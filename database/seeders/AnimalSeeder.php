<?php

namespace Database\Seeders;

use App\Models\AnimalCategory;
use Illuminate\Database\Seeder;

class AnimalSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Poultry
        $poultry = AnimalCategory::create([
            'name' => 'Poultry',
            'description' => 'Chickens, Turkeys, Ducks, etc.',
        ]);

        $poultrySubtypes = [
            'Broiler Chicks (0-3 weeks)' => [
                'ME' => 2900,
                'protein' => 21.0,
                'lysine' => 1.10,
                'methionine' => 0.50,
                'cystine' => 0.40,
                'calcium' => 1.0,
                'total_phosphorus' => 0.70,
                'available_phosphorus' => 0.45
            ],
            'Broiler Growers (4-6 weeks)' => [
                'ME' => 3000,
                'protein' => 19.0,
                'lysine' => 1.00,
                'methionine' => 0.45,
                'cystine' => 0.35,
                'calcium' => 0.90,
                'total_phosphorus' => 0.65,
                'available_phosphorus' => 0.40
            ],
            'Layers (Point of Lay)' => [
                'ME' => 2700,
                'protein' => 16.5,
                'lysine' => 0.75,
                'methionine' => 0.35,
                'cystine' => 0.30,
                'calcium' => 3.5,
                'total_phosphorus' => 0.65,
                'available_phosphorus' => 0.40
            ],
            'Layers (In Production)' => [
                'ME' => 2750,
                'protein' => 17.0,
                'lysine' => 0.80,
                'methionine' => 0.38,
                'cystine' => 0.32,
                'calcium' => 3.8,
                'total_phosphorus' => 0.70,
                'available_phosphorus' => 0.42
            ],
        ];

        foreach ($poultrySubtypes as $name => $nutrients) {
            $subtype = $poultry->subtypes()->create(['name' => $name]);
            $req = $subtype->nutrientRequirements()->create(['name' => 'Standard Requirements']);
            foreach ($nutrients as $key => $value) {
                $req->values()->create([
                    'nutrient_key' => $key,
                    'value' => $value,
                    'unit' => $key === 'ME' ? 'Kcal/Kg' : '%'
                ]);
            }
        }

        // 2. Goats
        $goats = AnimalCategory::create([
            'name' => 'Goats',
            'description' => 'Dairy and Meat Goats',
        ]);

        $goatSubtypes = [
            'Dairy Goats' => [
                'ME' => 2600,
                'protein' => 14.0,
                'lysine' => 0.60,
                'methionine' => 0.25,
                'calcium' => 0.80,
                'total_phosphorus' => 0.60,
                'available_phosphorus' => 0.35
            ],
            'Meat Goats' => [
                'ME' => 2500,
                'protein' => 12.0,
                'lysine' => 0.50,
                'methionine' => 0.20,
                'calcium' => 0.60,
                'total_phosphorus' => 0.50,
                'available_phosphorus' => 0.30
            ],
        ];

        foreach ($goatSubtypes as $name => $nutrients) {
            $subtype = $goats->subtypes()->create(['name' => $name]);
            $req = $subtype->nutrientRequirements()->create(['name' => 'Standard Requirements']);
            foreach ($nutrients as $key => $value) {
                // For goats, we might not have all amino acids, but we'll add what we have
                $req->values()->create([
                    'nutrient_key' => $key,
                    'value' => $value,
                    'unit' => $key === 'ME' ? 'Kcal/Kg' : '%'
                ]);
            }
        }
        // 3. Cattle
        $cattle = AnimalCategory::create([
            'name' => 'Cattle',
            'description' => 'Dairy and Beef Cattle',
        ]);

        $cattleSubtypes = [
            'Dairy Cow (Early Lactation)' => [
                'ME' => 2800,
                'protein' => 17.5,
                'lysine' => 1.20,
                'methionine' => 0.40,
                'calcium' => 0.95,
                'total_phosphorus' => 0.50,
                'available_phosphorus' => 0.38
            ],
            'Dairy Cow (Mid Lactation)' => [
                'ME' => 2600,
                'protein' => 16.0,
                'lysine' => 1.10,
                'methionine' => 0.35,
                'calcium' => 0.80,
                'total_phosphorus' => 0.45,
                'available_phosphorus' => 0.35
            ],
            'Dairy Cow (Late Lactation)' => [
                'ME' => 2400,
                'protein' => 14.5,
                'lysine' => 0.90,
                'methionine' => 0.30,
                'calcium' => 0.70,
                'total_phosphorus' => 0.40,
                'available_phosphorus' => 0.32
            ],
            'Dry Cow (Far-Off)' => [
                'ME' => 2100,
                'protein' => 12.0,
                'lysine' => 0.60,
                'methionine' => 0.20,
                'calcium' => 0.45,
                'total_phosphorus' => 0.30,
                'available_phosphorus' => 0.25
            ],
            'Dry Cow (Close-Up)' => [
                'ME' => 2500,
                'protein' => 14.0,
                'lysine' => 0.80,
                'methionine' => 0.28,
                'calcium' => 0.60,
                'total_phosphorus' => 0.40,
                'available_phosphorus' => 0.30
            ],
            'Beef Cattle (Growing)' => [
                'ME' => 2550,
                'protein' => 14.0,
                'lysine' => 0.85,
                'methionine' => 0.28,
                'calcium' => 0.65,
                'total_phosphorus' => 0.35,
                'available_phosphorus' => 0.28
            ],
            'Beef Cattle (Finishing)' => [
                'ME' => 2900,
                'protein' => 11.5,
                'lysine' => 0.60,
                'methionine' => 0.22,
                'calcium' => 0.50,
                'total_phosphorus' => 0.30,
                'available_phosphorus' => 0.25
            ],
            'Calf (Starter/Milk)' => [
                'ME' => 3100,
                'protein' => 20.0,
                'lysine' => 1.40,
                'methionine' => 0.45,
                'calcium' => 1.0,
                'total_phosphorus' => 0.60,
                'available_phosphorus' => 0.45
            ],
            'Heifer (Replacement)' => [
                'ME' => 2400,
                'protein' => 13.5,
                'lysine' => 0.70,
                'methionine' => 0.25,
                'calcium' => 0.60,
                'total_phosphorus' => 0.40,
                'available_phosphorus' => 0.30
            ]
        ];

        foreach ($cattleSubtypes as $name => $nutrients) {
            $subtype = $cattle->subtypes()->create(['name' => $name]);
            $req = $subtype->nutrientRequirements()->create(['name' => 'Standard Requirements']);
            foreach ($nutrients as $key => $value) {
                $req->values()->create([
                    'nutrient_key' => $key,
                    'value' => $value,
                    'unit' => $key === 'ME' ? 'Kcal/Kg' : '%'
                ]);
            }
        }
    }
}
