<?php

namespace App\Services;

use App\Models\AnimalSubtype;
use App\Models\Ingredient;
use Illuminate\Support\Facades\Http;

class FormulationService
{
    private $pythonServiceUrl;
    private $ruminantService;

    public function __construct(RuminantNutritionService $ruminantService)
    {
        $this->pythonServiceUrl = env('PYTHON_OPTIMIZER_URL', 'http://localhost:5000');
        $this->ruminantService = $ruminantService;
    }

    /**
     * Calculate feed formulation using Python Linear Programming service
     */
    public function calculate(AnimalSubtype $subtype, array $ingredientIds, array $percentages = [], array $animalStats = []): array
    {
        // Load ingredients with nutrients
        $ingredientsCollection = Ingredient::with('nutrients')
            ->whereIn('id', $ingredientIds)
            ->get();

        $ingredients = $ingredientsCollection->keyBy('id');

        if ($ingredientsCollection->count() !== count($ingredientIds)) {
            throw new \Exception('One or more ingredients not found');
        }

        // Check if Ruminant
        // We lazy load category to check the flag
        $isRuminant = $subtype->category->is_ruminant ?? false;

        // Convert to array for manipulation if it's a collection, or keep as is.
        // The service expects array of arrays or objects. Let's convert to array for the service.
        $ingredientsArray = $ingredientsCollection->toArray();

        if ($isRuminant) {
            $ingredientsArray = $this->ruminantService->prepareIngredients($ingredientsArray);
            // Re-key by ID to match the logic below
            $ingredients = collect($ingredientsArray)->keyBy('id');
            // Note: Ingredients now have 'dm', 'price_dm', and potentially estimated 'tdn' in 'nutrients'
        }

        $result = [];

        // If percentages provided, use manual mode
        if (!empty($percentages)) {
            $result = $this->calculateManual($subtype, $ingredients, $percentages, $isRuminant);
        } else {
            // Use Python LP optimizer for automatic optimization
            $result = $this->optimizeWithPython($subtype, $ingredients, $isRuminant, $animalStats);
        }

        // If Ruminant, we might want to ensure the output explicitly mentions As-Fed vs DM
        if ($isRuminant && isset($result['mix'])) {
            $result['mix'] = $this->ruminantService->convertResultsToAsFed($result['mix']);

            // Phase 2: Add Ruminant Specific Analysis (e.g. DMI check) if available
            // This is just a placeholder for now, actual implementation inside ruminantService
        }

        return $result;
    }

    /**
     * Manual calculation with user-defined percentages
     */
    /**
     * Helper to get requirements for subtype
     */
    private function getRequirements($subtype): array
    {
        $requirements = [];
        foreach ($subtype->nutrientRequirements()->with('values')->get() as $req) {
            foreach ($req->values as $value) {
                $requirements[$value->nutrient_key] = (float) $value->value;
            }
        }
        return $requirements;
    }

    /**
     * Calculate comprehensive nutritional analysis for the final mix
     */
    private function calculateNutritionalAnalysis(array $mix, $ingredients, bool $isRuminant): array
    {
        $totals = [];

        foreach ($mix as $item) {
            $percentage = $item['percentage'];
            if ($percentage <= 0)
                continue;

            $ingredient = $ingredients[$item['ingredient_id']] ?? null;
            if (!$ingredient)
                continue;

            $ingObj = (object) $ingredient;

            // Get nutrients (handling both array and collection access if needed)
            $iNutrients = is_array($ingObj->nutrients) ? $ingObj->nutrients : $ingObj->nutrients->toArray();

            // Flatten nutrients
            $flatNutrients = [];
            foreach ($iNutrients as $k => $v) {
                if (is_numeric($k) && isset($v['nutrient_key'])) {
                    $flatNutrients[$v['nutrient_key']] = $v['value'];
                } else {
                    $flatNutrients[$k] = $v;
                }
            }

            // Iterate all nutrients in this ingredient and add to totals
            foreach ($flatNutrients as $key => $val) {
                if (!is_numeric($val))
                    continue;

                if (!isset($totals[$key]))
                    $totals[$key] = 0;

                // For Ruminants: "nutrients" are usually on DM basis (if configured properly in Service)
                // The mix percentage is on As-Fed basis usually? 
                // Wait, in Manual mode, percentage is usually user input (As-Fed).
                // In Python mode, valid result is often As-Fed or DM depending on model.
                // Re-reading logic:
                // Manual: inputs As-Fed %.
                // Python: Usually returns As-Fed % if constraints were adjusted, or we just treat it as such.
                // Ruminant Logic: Logic says: $nValAsFed = $nVal * ($dm / 100).

                $dm = $isRuminant ? ($ingObj->dm ?? 100) : 100;

                if ($isRuminant && $key !== 'dm') {
                    // Convert DM-basis nutrient to As-Fed contributions
                    $nValAsFed = $val * ($dm / 100);
                    $totals[$key] += ($percentage / 100) * $nValAsFed;
                } else {
                    $totals[$key] += ($percentage / 100) * $val;
                }
            }

            // Should also ensure DM is calculated if not present in nutrients explicitly
            if (!isset($flatNutrients['dm']) && $isRuminant) {
                if (!isset($totals['dm']))
                    $totals['dm'] = 0;
                $totals['dm'] += ($percentage / 100) * ($ingObj->dm ?? 100);
            }
        }

        // Clean up formatting
        return array_map(fn($v) => round($v, 3), $totals);
    }

    /**
     * Manual calculation with user-defined percentages
     */
    private function calculateManual($subtype, $ingredients, array $percentages, bool $isRuminant = false): array
    {
        $totalPercentage = array_sum($percentages);
        if (abs($totalPercentage - 100) > 0.01) {
            throw new \Exception('Percentages must sum to 100%');
        }

        $mix = [];
        $totalCostPerKg = 0;

        foreach ($ingredients as $id => $ingredient) {
            $ingObj = (object) $ingredient;

            $percentage = $percentages[$ingObj->id];
            $weight_kg = ($percentage / 100) * 1000;

            // For Manual, we assume user inputs As-Fed %, so we calculate Cost As-Fed
            $cost = $ingObj->default_price * ($weight_kg / 1000);

            $dm = $isRuminant ? ($ingObj->dm ?? 100) : 100;

            // We still need nutrients attached to mix item for display if needed
            $nutrientValues = [];
            $iNutrients = is_array($ingObj->nutrients) ? $ingObj->nutrients : $ingObj->nutrients->toArray();
            foreach ($iNutrients as $k => $v) {
                if (is_numeric($k)) {
                    $nutrientValues[$v['nutrient_key']] = $v['value'];
                } else {
                    $nutrientValues[$k] = $v;
                }
            }

            $totalCostPerKg += $cost;

            $mix[] = [
                'ingredient' => $ingObj->name,
                'ingredient_id' => $ingObj->id,
                'percentage' => round($percentage, 2),
                'weight_kg' => round($weight_kg, 2),
                'dm_percentage' => $dm,
                'cost' => round($cost, 4),
                'nutrients' => $nutrientValues
            ];
        }

        $nutritionalAnalysis = $this->calculateNutritionalAnalysis($mix, $ingredients, $isRuminant);

        return [
            'animal' => $subtype->name,
            'total_cost_per_kg' => round($totalCostPerKg, 4),
            'mix' => $mix,
            'nutritional_analysis' => $nutritionalAnalysis,
            'target_nutrients' => $this->getRequirements($subtype),
            'optimization_mode' => 'manual',
            'is_ruminant' => $isRuminant
        ];
    }

    /**
     * Optimize using Python LP service
     */
    private function optimizeWithPython($subtype, $ingredients, bool $isRuminant = false, array $animalStats = []): array
    {
        $requirements = $this->getRequirements($subtype);

        // Phase 2: Dynamic Requirements for Ruminants
        if ($isRuminant && !empty($animalStats)) {
            $requirements = $this->ruminantService->calculateDynamicRequirements($animalStats, $subtype, $requirements);
        }

        // Prepare ingredient data for Python service
        $ingredientsData = [];
        foreach ($ingredients as $ingredient) {
            $ingObj = (object) $ingredient;

            $nutrients = [];
            $iNutrients = is_array($ingObj->nutrients) ? $ingObj->nutrients : $ingObj->nutrients->toArray();

            foreach ($iNutrients as $k => $v) {
                if (is_numeric($k)) {
                    $nutrients[$v['nutrient_key']] = (float) $v['value'];
                } else {
                    $nutrients[$k] = (float) $v;
                }
            }

            // If Ruminant, use Price DM
            $price = $isRuminant ? ($ingObj->price_dm ?? $ingObj->default_price) : $ingObj->default_price;

            $ingredientsData[] = [
                'id' => $ingObj->id,
                'name' => $ingObj->name,
                'price' => $price,
                'nutrients' => $nutrients
            ];
        }

        // Call Python service
        try {
            $response = Http::timeout(30)->post($this->pythonServiceUrl . '/optimize', [
                'ingredients' => $ingredientsData,
                'requirements' => $requirements
            ]);

            if (!$response->successful()) {
                throw new \Exception('Python optimizer error: ' . $response->json('message', 'Unknown error'));
            }

            $result = $response->json();

            if (!$result['success']) {
                throw new \Exception($result['message']);
            }

            // Ensure all selected ingredients are included in the mix (even if 0%)
            $mix = $result['mix'];
            $usedIngredientNames = collect($mix)->pluck('ingredient')->toArray();

            foreach ($ingredients as $ingredient) {
                $ingObj = (object) $ingredient;
                if (!in_array($ingObj->name, $usedIngredientNames)) {
                    $mix[] = [
                        'ingredient' => $ingObj->name,
                        'ingredient_id' => $ingObj->id,
                        'percentage' => 0,
                        'weight_kg' => 0,
                        'dm_percentage' => $ingObj->dm ?? 100, // Important for conversion
                        'cost' => 0,
                        'nutrients' => []
                    ];
                } else {
                    // Update the existing mix item with DM info for later conversion
                    foreach ($mix as &$mItem) {
                        if ($mItem['ingredient_id'] == $ingObj->id) {
                            $mItem['dm_percentage'] = $ingObj->dm ?? 100;
                        }
                    }
                }
            }

            // Re-calculate nutritional analysis in PHP to ensure all derived nutrients (like TDN) are included
            // relying on the Python service return might be incomplete if it only returns constraints
            $nutritionalAnalysis = $this->calculateNutritionalAnalysis($mix, $ingredients, $isRuminant);

            return [
                'animal' => $subtype->name,
                'total_cost_per_kg' => $result['total_cost_per_kg'],
                'mix' => $mix,
                'nutritional_analysis' => $nutritionalAnalysis,
                'target_nutrients' => $requirements,
                'optimization_mode' => 'automatic',
                'optimization_status' => $result['optimization_status'] ?? 'Success',
                'is_perfect' => $result['is_perfect'] ?? true,
                'unmet_requirements' => $result['unmet_requirements'] ?? [],
                'is_ruminant' => $isRuminant
            ];

        } catch (\Exception $e) {
            if (str_contains($e->getMessage(), 'Python optimizer error')) {
                throw $e;
            }
            throw new \Exception('Failed to connect to Python optimizer: ' . $e->getMessage());
        }
    }
}
