<?php

namespace Database\Seeders;

use App\Models\Ingredient;
use Illuminate\Database\Seeder;

class IngredientSeeder extends Seeder
{
    public function run(): void
    {
        \Illuminate\Support\Facades\DB::table('ingredient_nutrients')->delete();
        \Illuminate\Support\Facades\DB::table('ingredients')->delete();

        $ingredients = [
            ['name' => 'Corn (Yellow)', 'category' => 'Grains', 'image' => '/images/ingredients/corn.png', 'price' => 0.25, 'ME' => 3350, 'protein' => 8.50, 'lysine' => 0.26, 'methionine' => 0.18, 'cystine' => 0.18, 'calcium' => 0.02, 'tp' => 0.28, 'ap' => 0.084],
            ['name' => 'Corn Gluten Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/corn-gluten.png', 'price' => 0.60, 'ME' => 3720, 'protein' => 62.00, 'lysine' => 1.03, 'methionine' => 1.49, 'cystine' => 1.10, 'calcium' => 0.01, 'tp' => 0.50, 'ap' => 0.150],
            ['name' => 'Corn Gluten Feed', 'category' => 'Byproducts', 'image' => '/images/ingredients/corn-feed.png', 'price' => 0.20, 'ME' => 1750, 'protein' => 21.00, 'lysine' => 0.63, 'methionine' => 0.45, 'cystine' => 0.51, 'calcium' => 0.40, 'tp' => 0.80, 'ap' => 0.240],
            ['name' => 'Full-Fat Soybean Meal (36%)', 'category' => 'Proteins', 'image' => '/images/ingredients/soybean.png', 'price' => 0.45, 'ME' => 3950, 'protein' => 36.00, 'lysine' => 2.40, 'methionine' => 0.53, 'cystine' => 0.53, 'calcium' => 0.25, 'tp' => 0.55, 'ap' => 0.165],
            ['name' => 'Soybean Meal (44%)', 'category' => 'Proteins', 'image' => '/images/ingredients/soybean.png', 'price' => 0.40, 'ME' => 2230, 'protein' => 44.00, 'lysine' => 2.69, 'methionine' => 0.62, 'cystine' => 0.66, 'calcium' => 0.29, 'tp' => 0.65, 'ap' => 0.195],
            ['name' => 'Soybean Meal (48%)', 'category' => 'Proteins', 'image' => '/images/ingredients/soybean.png', 'price' => 0.42, 'ME' => 2440, 'protein' => 48.00, 'lysine' => 2.96, 'methionine' => 0.67, 'cystine' => 0.72, 'calcium' => 0.27, 'tp' => 0.62, 'ap' => 0.186],
            ['name' => 'Cotton Seed Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/cottonseed.png', 'price' => 0.30, 'ME' => 2400, 'protein' => 41.00, 'lysine' => 1.76, 'methionine' => 0.51, 'cystine' => 0.62, 'calcium' => 0.15, 'tp' => 0.97, 'ap' => 0.291],
            ['name' => 'Sunflower Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/sunflower.png', 'price' => 0.28, 'ME' => 1543, 'protein' => 32.00, 'lysine' => 1.00, 'methionine' => 0.50, 'cystine' => 0.50, 'calcium' => 0.21, 'tp' => 0.93, 'ap' => 0.279],
            ['name' => 'Sunflower Meal (without hulls)', 'category' => 'Proteins', 'image' => '/images/ingredients/sunflower.png', 'price' => 0.35, 'ME' => 2320, 'protein' => 45.40, 'lysine' => 1.24, 'methionine' => 0.80, 'cystine' => 0.64, 'calcium' => 0.37, 'tp' => 1.00, 'ap' => 0.300],
            ['name' => 'Barley (grains)', 'category' => 'Grains', 'image' => '/images/ingredients/barley.png', 'price' => 0.22, 'ME' => 2640, 'protein' => 11.00, 'lysine' => 0.40, 'methionine' => 0.18, 'cystine' => 0.24, 'calcium' => 0.03, 'tp' => 0.36, 'ap' => 0.108],
            ['name' => 'Sorghum (grains)', 'category' => 'Grains', 'image' => '/images/ingredients/sorghum.png', 'price' => 0.23, 'ME' => 3212, 'protein' => 11.00, 'lysine' => 0.22, 'methionine' => 0.15, 'cystine' => 0.11, 'calcium' => 0.04, 'tp' => 0.32, 'ap' => 0.096],
            ['name' => 'Rice Bran', 'category' => 'Byproducts', 'image' => '/images/ingredients/rice-bran.png', 'price' => 0.18, 'ME' => 2980, 'protein' => 12.90, 'lysine' => 0.59, 'methionine' => 0.26, 'cystine' => 0.27, 'calcium' => 0.07, 'tp' => 1.50, 'ap' => 0.450],
            ['name' => 'Wheat Bran', 'category' => 'Byproducts', 'image' => '/images/ingredients/wheat-bran.png', 'price' => 0.15, 'ME' => 1300, 'protein' => 15.70, 'lysine' => 0.61, 'methionine' => 0.23, 'cystine' => 0.32, 'calcium' => 0.14, 'tp' => 1.15, 'ap' => 0.345],
            ['name' => 'Fish Meal (72%)', 'category' => 'Proteins', 'image' => '/images/ingredients/fish-meal.png', 'price' => 1.20, 'ME' => 3190, 'protein' => 72.30, 'lysine' => 5.47, 'methionine' => 2.16, 'cystine' => 0.72, 'calcium' => 2.29, 'tp' => 1.70, 'ap' => 1.700],
            ['name' => 'Fish Meal (60%)', 'category' => 'Proteins', 'image' => '/images/ingredients/fish-meal.png', 'price' => 1.00, 'ME' => 2820, 'protein' => 60.05, 'lysine' => 4.51, 'methionine' => 1.63, 'cystine' => 0.57, 'calcium' => 5.11, 'tp' => 2.88, 'ap' => 2.880],
            ['name' => 'Meat Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/meat-meal.png', 'price' => 0.80, 'ME' => 2195, 'protein' => 54.40, 'lysine' => 3.00, 'methionine' => 0.75, 'cystine' => 0.66, 'calcium' => 8.27, 'tp' => 4.10, 'ap' => 4.100],
            ['name' => 'Feather Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/feather-meal.png', 'price' => 0.50, 'ME' => 2360, 'protein' => 81.00, 'lysine' => 2.28, 'methionine' => 0.57, 'cystine' => 4.34, 'calcium' => 0.33, 'tp' => 0.55, 'ap' => 0.550],
            ['name' => 'Poultry by product Meal', 'category' => 'Proteins', 'image' => '/images/ingredients/poultry-meal.png', 'price' => 0.70, 'ME' => 2950, 'protein' => 60.00, 'lysine' => 3.10, 'methionine' => 0.99, 'cystine' => 0.98, 'calcium' => 3.00, 'tp' => 1.70, 'ap' => 1.700],
            ['name' => 'Corn Oil', 'category' => 'Fats', 'image' => '/images/ingredients/oil.png', 'price' => 1.50, 'ME' => 9870, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
            ['name' => 'Sunflower Oil', 'category' => 'Fats', 'image' => '/images/ingredients/oil.png', 'price' => 1.40, 'ME' => 9659, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
            ['name' => 'Palm Oil', 'category' => 'Fats', 'image' => '/images/ingredients/oil.png', 'price' => 1.20, 'ME' => 5800, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
            ['name' => 'Calcium Carbonate (limestone)', 'category' => 'Minerals', 'image' => '/images/ingredients/limestone.png', 'price' => 0.10, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 38.00, 'tp' => 0, 'ap' => 0],
            ['name' => 'Bone Meal', 'category' => 'Minerals', 'image' => '/images/ingredients/bone-meal.png', 'price' => 0.30, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 29.80, 'tp' => 12.50, 'ap' => 12.500],
            ['name' => 'Monocalcium Phosphate', 'category' => 'Minerals', 'image' => '/images/ingredients/minerals.png', 'price' => 0.40, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 16.00, 'tp' => 21.00, 'ap' => 21.000],
            ['name' => 'Dicalcium Phosphate', 'category' => 'Minerals', 'image' => '/images/ingredients/minerals.png', 'price' => 0.38, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 22.00, 'tp' => 18.70, 'ap' => 18.700],
            ['name' => 'Oyster Shells', 'category' => 'Minerals', 'image' => '/images/ingredients/oyster.png', 'price' => 0.12, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 0, 'cystine' => 0, 'calcium' => 38.00, 'tp' => 0.10, 'ap' => 0.100],
            ['name' => 'D-L Methionine', 'category' => 'Amino Acids', 'image' => '/images/ingredients/amino.png', 'price' => 5.00, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 100, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
            ['name' => 'Meth Hydroxy-Analogue (MHA)', 'category' => 'Amino Acids', 'image' => '/images/ingredients/amino.png', 'price' => 4.50, 'ME' => 0, 'protein' => 0, 'lysine' => 0, 'methionine' => 86, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
            ['name' => 'HCl Lysine', 'category' => 'Amino Acids', 'image' => '/images/ingredients/amino.png', 'price' => 6.00, 'ME' => 0, 'protein' => 0, 'lysine' => 100, 'methionine' => 0, 'cystine' => 0, 'calcium' => 0, 'tp' => 0, 'ap' => 0],
        ];

        foreach ($ingredients as $data) {
            $ingredient = Ingredient::create([
                'name' => $data['name'],
                'image' => $data['image'],
                'category' => $data['category'],
                'default_price' => $data['price'],
                'price_unit' => 'kg'
            ]);

            // Add all nutritional values
            $nutrients = [
                'ME' => $data['ME'],
                'protein' => $data['protein'],
                'lysine' => $data['lysine'],
                'methionine' => $data['methionine'],
                'cystine' => $data['cystine'],
                'calcium' => $data['calcium'],
                'total_phosphorus' => $data['tp'],
                'available_phosphorus' => $data['ap']
            ];

            foreach ($nutrients as $key => $value) {
                $ingredient->nutrients()->create([
                    'nutrient_key' => $key,
                    'value' => $value,
                    'unit' => $key === 'ME' ? 'Kcal/Kg' : '%'
                ]);
            }
        }
    }
}
