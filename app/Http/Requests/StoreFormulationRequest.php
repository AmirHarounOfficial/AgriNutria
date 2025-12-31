<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreFormulationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'animal_subtype_id' => 'required|exists:animal_subtypes,id',
            'name' => 'required|string|max:255',
            'total_cost' => 'required|numeric',
            'items' => 'required|array',
            'items.*.ingredient_name' => 'required|string',
            'items.*.percentage' => 'required|numeric',
            'items.*.weight_kg' => 'required|numeric',
            'items.*.cost' => 'required|numeric',
            'nutritional_analysis' => 'required|array',
        ];
    }
}
