<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Ingredient;
use App\Models\IngredientNutrient;

class RuminantIngredientUpdateSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Update Existing Ingredients with Ruminant Values (DM, ADF, NDF, RDP Cost)
        // Values approximate for 100% DM Basis logic, but entered here.
        // Note: Our system uses 'default_price' for As-Fed.

        $updates = [
            'Corn (Yellow)' => [
                'dm' => 89,
                'adf' => 3.0,
                'ndf' => 9.0,
                'fat' => 4.0,
                'tdn' => 88.0,
                'rdp_coeff' => 0.60
            ],
            'Soybean Meal (48%)' => [
                'dm' => 90,
                'adf' => 5.0,
                'ndf' => 8.0,
                'fat' => 1.0,
                'tdn' => 80.0,
                'rdp_coeff' => 0.65
            ],
            'Barley (grains)' => [
                'dm' => 89,
                'adf' => 6.0,
                'ndf' => 19.0,
                'fat' => 2.0,
                'tdn' => 83.0,
                'rdp_coeff' => 0.75
            ],
            'Wheat Bran' => [
                'dm' => 89,
                'adf' => 11.0,
                'ndf' => 36.0,
                'fat' => 4.0,
                'tdn' => 70.0,
                'rdp_coeff' => 0.70
            ]
        ];

        foreach ($updates as $name => $nutrients) {
            $ing = Ingredient::where('name', $name)->first();
            if ($ing) {
                // Update or Create Nutrients
                foreach ($nutrients as $key => $value) {
                    IngredientNutrient::updateOrCreate(
                        ['ingredient_id' => $ing->id, 'nutrient_key' => $key],
                        ['value' => $value, 'unit' => ($key === 'rdp_coeff' ? 'coeff' : '%')]
                    );
                }
                $this->command->info("Updated {$name}");
            }
        }

        // 2. Add Alfalfa Hay (Roughage) if missing - Crucial for Ruminants
        $alfalfa = Ingredient::firstOrCreate(
            ['name' => 'Alfalfa Hay (Mid-bloom)'],
            [
                'category' => 'Roughages',
                'default_price' => 0.15, // As Fed price
                'price_unit' => 'kg'
            ]
        );

        $alfalfaNutrients = [
            'ME' => 2200, // Roughly
            'protein' => 17.0,
            'dm' => 90.0,
            'adf' => 30.0,
            'ndf' => 40.0,
            'fat' => 2.0,
            'tdn' => 60.0,
            'rdp_coeff' => 0.75,
            'calcium' => 1.4,
            'total_phosphorus' => 0.25
        ];

        foreach ($alfalfaNutrients as $key => $value) {
            IngredientNutrient::updateOrCreate(
                ['ingredient_id' => $alfalfa->id, 'nutrient_key' => $key],
                ['value' => $value, 'unit' => ($key === 'ME' ? 'Kcal/Kg' : '%')]
            );
        }
        $this->command->info("Ensured Alfalfa Hay exists");
    }
}
