<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Services\RuminantNutritionService;

class RuminantNutritionServiceTest extends TestCase
{
    public function test_calculate_tdn_from_adf()
    {
        $service = new RuminantNutritionService();

        // Formula: 88.9 - (0.779 * ADF)
        // ADF = 30 -> TDN = 88.9 - 23.37 = 65.53
        $tdn = $service->calculateTDNfromADF(30);
        $this->assertEquals(65.53, $tdn);

        // Clamping check
        // ADF = 100 -> TDN = 88.9 - 77.9 = 11 (Should clamp to 40)
        $tdnLow = $service->calculateTDNfromADF(100);
        $this->assertEquals(40, $tdnLow);
    }

    public function test_prepare_ingredients_logic()
    {
        $service = new RuminantNutritionService();

        $ingredients = [
            [
                'id' => 1,
                'name' => 'Test Hay',
                'price' => 100, // As Fed
                'nutrients' => [
                    'adf' => 30,
                    'dm' => 90
                ]
            ]
        ];

        $prepared = $service->prepareIngredients($ingredients);
        $ing = $prepared[0];

        // Check DM
        $this->assertEquals(90, $ing['dm']);

        // Check Price DM Conversion: 100 / 0.9 = 111.111...
        $this->assertEquals(111.11111111111111, $ing['price_dm']);

        // Check TDN calculation (was missing, should be calc from ADF)
        // TDN = 65.53
        $this->assertEquals(65.53, $ing['nutrients']['tdn']);
    }

    public function test_prepare_ingredients_handles_missing_price()
    {
        $service = new RuminantNutritionService();
        $ingredients = [
            [
                'id' => 1,
                'name' => 'Test',
                // no price key
                'default_price' => 100,
                'nutrients' => ['dm' => 100]
            ]
        ];

        $prepared = $service->prepareIngredients($ingredients);
        $this->assertEquals(100, $prepared[0]['price_dm']);
    }

    public function test_calculate_energy_values_from_tdn()
    {
        $service = new RuminantNutritionService();
        $ingredients = [
            [
                'id' => 1,
                'name' => 'Corn',
                'price' => 200,
                'nutrients' => ['tdn' => 88, 'dm' => 88] // High energy
            ]
        ];

        $prepared = $service->prepareIngredients($ingredients);
        $ing = $prepared[0];

        // DE = 88/100 * 4.409 = 3.87992
        $this->assertEqualsWithDelta(3.88, $ing['nutrients']['de'], 0.01);

        // ME = 3.88 * 0.82 = 3.18
        $this->assertEqualsWithDelta(3.18, $ing['nutrients']['me'], 0.01);

        // Check NEl, NEm, NEg existence
        $this->assertTrue(isset($ing['nutrients']['nel']));
        $this->assertTrue(isset($ing['nutrients']['nem']));
        $this->assertTrue(isset($ing['nutrients']['neg']));
    }

    public function test_calculate_dynamic_requirements()
    {
        $service = new RuminantNutritionService();
        $stats = [
            'body_weight' => 500,
            'milk_yield' => 20,
            'daily_gain' => 0
        ];

        // Mock simple subtype if needed, but method accepts null
        $reqs = $service->calculateDynamicRequirements($stats, null, []);

        // DMI Max = (500 * 0.02) + (20 * 0.1) = 10 + 2 = 12 kg
        $this->assertEquals(12, $reqs['dmi_max']);

        // NEm Total = 0.08 * 500^0.75 = 0.08 * 105.73 = 8.45 Mcal/day
        // Requirement is Density: 8.45 / 12 = 0.704 Mcal/kg
        $this->assertEqualsWithDelta(0.704, $reqs['nem_min'], 0.01);

        // NEl Total = (0.74 * 20) + (0.08 * 500^0.75) = 14.8 + 8.45 = 23.25 Mcal/day
        // Density = 23.25 / 12 = 1.937 Mcal/kg
        $this->assertEqualsWithDelta(1.937, $reqs['nel_min'], 0.01);
    }
}
