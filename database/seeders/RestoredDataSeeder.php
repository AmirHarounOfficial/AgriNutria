<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\AnimalCategory;
use App\Models\Ingredient;

class RestoredDataSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            $this->seedAnimals();
            $this->seedIngredients();
        });
    }

    private function seedAnimals()
    {
        // 1. Animal Categories
        // ID 1: Poultry
        $poultry = AnimalCategory::updateOrCreate(
            ['name' => 'Poultry'],
            ['description' => 'Chickens, Turkeys, Ducks, etc.', 'id' => 1] // Force ID if possible/needed, but usually rely on name
        );

        // ID 2: Goats
        $goats = AnimalCategory::updateOrCreate(
            ['name' => 'Goats'],
            ['description' => 'Dairy and Meat Goats', 'id' => 2]
        );

        // 2. Animal Subtypes
        // ID 1: Broiler Chicken (Category 1)
        $broiler = $poultry->subtypes()->updateOrCreate(
            ['name' => 'Broiler Chicken'],
            ['id' => 1]
        );

        // ID 2: Dairy Goat (Category 2)
        $dairyGoat = $goats->subtypes()->updateOrCreate(
            ['name' => 'Dairy Goat'],
            ['id' => 2]
        );

        // 3. Nutrient Requirements & Values
        // Broiler Chicken Requirements (ID 1)
        // min_age 0, max_age 14
        $broilerReq = $broiler->nutrientRequirements()->updateOrCreate(
            ['min_age_days' => 0, 'max_age_days' => 14], // Identifier
            [
                'name' => 'Standard',
                'min_weight_kg' => null,
                'max_weight_kg' => null
            ]
        );

        // Values for Broiler
        $broilerReq->values()->updateOrCreate(['nutrient_key' => 'protein'], ['value' => 22.0, 'unit' => '%']);
        $broilerReq->values()->updateOrCreate(['nutrient_key' => 'lysine'], ['value' => 1.2, 'unit' => '%']);
        $broilerReq->values()->updateOrCreate(['nutrient_key' => 'methionine'], ['value' => 0.5, 'unit' => '%']);
        $broilerReq->values()->updateOrCreate(['nutrient_key' => 'energy'], ['value' => 3000.0, 'unit' => 'kcal/kg']);


        // Dairy Goat Requirements (ID 2)
        // min_weight 40, max_weight 60
        $goatReq = $dairyGoat->nutrientRequirements()->updateOrCreate(
            ['min_weight_kg' => 40, 'max_weight_kg' => 60],
            [
                'name' => 'Standard',
                'min_age_days' => null,
                'max_age_days' => null
            ]
        );

        // Values for Goat
        $goatReq->values()->updateOrCreate(['nutrient_key' => 'protein'], ['value' => 16.0, 'unit' => '%']);
        $goatReq->values()->updateOrCreate(['nutrient_key' => 'calcium'], ['value' => 0.6, 'unit' => '%']);
        $goatReq->values()->updateOrCreate(['nutrient_key' => 'phosphorus'], ['value' => 0.4, 'unit' => '%']);
    }

    private function seedIngredients()
    {
        // 1. Corn (Yellow)
        $corn = Ingredient::updateOrCreate(
            ['name' => 'Corn (Yellow)'],
            [
                'category' => 'Grains',
                'default_price' => 0.25,
                'price_unit' => 'kg',
                'id' => 1
            ]
        );
        // Nutrients for Corn
        $corn->nutrients()->updateOrCreate(['nutrient_key' => 'protein'], ['value' => 8.50, 'unit' => '%']);
        $corn->nutrients()->updateOrCreate(['nutrient_key' => 'energy'], ['value' => 3350.00, 'unit' => 'kcal/kg']);
        $corn->nutrients()->updateOrCreate(['nutrient_key' => 'lysine'], ['value' => 0.24, 'unit' => '%']);
        $corn->nutrients()->updateOrCreate(['nutrient_key' => 'methionine'], ['value' => 0.18, 'unit' => '%']);
        $corn->nutrients()->updateOrCreate(['nutrient_key' => 'fiber'], ['value' => 2.20, 'unit' => '%']);

        // 2. Soybean Meal (44%)
        $soya = Ingredient::updateOrCreate(
            ['name' => 'Soybean Meal (44%)'],
            [
                'category' => 'Proteins',
                'default_price' => 0.55,
                'price_unit' => 'kg',
                'id' => 2
            ]
        );
        // Nutrients for Soya
        $soya->nutrients()->updateOrCreate(['nutrient_key' => 'protein'], ['value' => 44.00, 'unit' => '%']);
        $soya->nutrients()->updateOrCreate(['nutrient_key' => 'energy'], ['value' => 2230.00, 'unit' => 'kcal/kg']);
        $soya->nutrients()->updateOrCreate(['nutrient_key' => 'lysine'], ['value' => 2.90, 'unit' => '%']);
        $soya->nutrients()->updateOrCreate(['nutrient_key' => 'methionine'], ['value' => 0.65, 'unit' => '%']);
        $soya->nutrients()->updateOrCreate(['nutrient_key' => 'fiber'], ['value' => 7.00, 'unit' => '%']);

        // 3. Wheat Bran
        $wheat = Ingredient::updateOrCreate(
            ['name' => 'Wheat Bran'],
            [
                'category' => 'By-products',
                'default_price' => 0.18,
                'price_unit' => 'kg',
                'id' => 3
            ]
        );
        // Nutrients for Wheat
        $wheat->nutrients()->updateOrCreate(['nutrient_key' => 'protein'], ['value' => 15.00, 'unit' => '%']);
        $wheat->nutrients()->updateOrCreate(['nutrient_key' => 'energy'], ['value' => 1300.00, 'unit' => 'kcal/kg']);
        $wheat->nutrients()->updateOrCreate(['nutrient_key' => 'lysine'], ['value' => 0.60, 'unit' => '%']);
        $wheat->nutrients()->updateOrCreate(['nutrient_key' => 'fiber'], ['value' => 10.00, 'unit' => '%']);
    }
}
