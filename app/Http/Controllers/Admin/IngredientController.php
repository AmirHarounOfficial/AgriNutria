<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Ingredient;
use Illuminate\Http\Request;

class IngredientController extends Controller
{
    public function index()
    {
        return Ingredient::with('nutrients')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string',
            'default_price' => 'required|numeric',
        ]);

        $ingredient = Ingredient::create($request->only('name', 'category', 'default_price', 'price_unit'));

        if ($request->has('nutrients')) {
            foreach ($request->nutrients as $nutrient) {
                $ingredient->nutrients()->create($nutrient);
            }
        }

        return response()->json($ingredient->load('nutrients'), 201);
    }

    public function update(Request $request, $id)
    {
        $ingredient = Ingredient::findOrFail($id);
        $ingredient->update($request->only('name', 'category', 'default_price', 'price_unit'));

        if ($request->has('nutrients')) {
            $ingredient->nutrients()->delete();
            foreach ($request->nutrients as $nutrient) {
                $ingredient->nutrients()->create($nutrient);
            }
        }

        return response()->json($ingredient->load('nutrients'));
    }

    public function destroy($id)
    {
        Ingredient::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
