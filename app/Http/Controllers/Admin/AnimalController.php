<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AnimalCategory;
use App\Models\AnimalSubtype;
use Illuminate\Http\Request;

class AnimalController extends Controller
{
    public function categories()
    {
        return AnimalCategory::with('subtypes.nutrientRequirements.values')->get();
    }

    public function storeCategory(Request $request)
    {
        $request->validate(['name' => 'required|string|max:255']);
        $category = AnimalCategory::create($request->only('name', 'description'));
        return response()->json($category, 201);
    }

    public function updateCategory(Request $request, $id)
    {
        $category = AnimalCategory::findOrFail($id);
        $category->update($request->only('name', 'description'));
        return response()->json($category);
    }

    public function deleteCategory($id)
    {
        AnimalCategory::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function storeSubtype(Request $request)
    {
        $request->validate([
            'animal_category_id' => 'required|exists:animal_categories,id',
            'name' => 'required|string|max:255'
        ]);
        $subtype = AnimalSubtype::create($request->only('animal_category_id', 'name'));
        return response()->json($subtype, 201);
    }

    public function deleteSubtype($id)
    {
        AnimalSubtype::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function updateRequirements(Request $request, $subtypeId)
    {
        $subtype = AnimalSubtype::findOrFail($subtypeId);

        // Create or get 'Standard' requirement set
        $reqSet = $subtype->nutrientRequirements()->firstOrCreate(
            ['name' => 'Standard'],
            ['min_age_days' => 0]
        );

        if ($request->has('requirements')) {
            $reqSet->values()->delete();
            foreach ($request->requirements as $nutrientKey => $value) {
                if ($value !== null && $value !== '') {
                    $reqSet->values()->create([
                        'nutrient_key' => $nutrientKey,
                        'value' => $value,
                        'unit' => '%' // Default unit
                    ]);
                }
            }
        }

        return response()->json($reqSet->load('values'));
    }
}
