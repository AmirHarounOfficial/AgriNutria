<?php

namespace App\Http\Controllers;

use App\Models\AnimalSubtype;
use App\Services\FormulationService;
use Illuminate\Http\Request;
use Exception;

use Mccarlosen\LaravelMpdf\Facades\LaravelMpdf as Pdf;

class FormulationController extends Controller
{
    protected $calculator;

    public function __construct(FormulationService $calculator)
    {
        $this->calculator = $calculator;
    }

    public function exportPdf(Request $request)
    {
        $data = $request->validate([
            'animal' => 'required|string',
            'total_cost_per_kg' => 'required|numeric',
            'mix' => 'required|array',
            'nutritional_analysis' => 'required|array',
            'optimization_mode' => 'nullable|string',
            'target_nutrients' => 'nullable|array',
            'locale' => 'nullable|string|in:en,ar,fr,es',
            'animal_stats' => 'nullable|array'
        ]);

        $pdf = Pdf::loadView('reports.formulation', ['data' => $data]);

        return $pdf->download('formulation.pdf');
    }

    public function calculate(Request $request)
    {
        $request->validate([
            'animal_subtype_id' => 'required|exists:animal_subtypes,id',
            'ingredients' => 'required|array|min:1',
            'percentages' => 'nullable|array',
            'animal_stats' => 'nullable|array'
        ]);

        try {
            $subtype = AnimalSubtype::with('nutrientRequirements.values')->findOrFail($request->animal_subtype_id);
            $result = $this->calculator->calculate(
                $subtype,
                $request->ingredients,
                $request->percentages ?? [],
                $request->animal_stats ?? []
            );
            return response()->json($result);
        } catch (Exception $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    public function store(\App\Http\Requests\StoreFormulationRequest $request)
    {
        $formulation = $request->user()->formulations()->create([
            'animal_subtype_id' => $request->animal_subtype_id,
            'name' => $request->name,
            'total_cost' => $request->total_cost,
            'nutritional_analysis' => $request->nutritional_analysis,
        ]);

        foreach ($request->items as $item) {
            $formulation->items()->create([
                'ingredient_name' => $item['ingredient_name'],
                'percentage' => $item['percentage'],
                'weight_kg' => $item['weight_kg'],
                'cost' => $item['cost'],
            ]);
        }

        return response()->json(['message' => 'Formulation saved successfully', 'id' => $formulation->id]);
    }

    public function index(Request $request)
    {
        return $request->user()->formulations()
            ->with(['items', 'subtype.nutrientRequirements.values'])
            ->latest()
            ->get();
    }
}
