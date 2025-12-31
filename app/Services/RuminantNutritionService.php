<?php

namespace App\Services;

class RuminantNutritionService
{
    /**
     * Pennsylvania State Equation for Forage/Roughage
     * TDN (%) = 88.9 - (0.779 * ADF%)
     */
    public function calculateTDNfromADF(float $adf): float
    {
        // Clamp result to reasonable range (40-90%)
        $tdn = 88.9 - (0.779 * $adf);
        return max(40, min(90, $tdn));
    }

    /**
     * Estimate missing parameters for ruminant calculation.
     * Specifically fills TDN if ADF is present.
     */
    /**
     * Calculate Net Energy systems from TDN
     * Formulas based on NRC standards
     */
    private function calculateEnergyValues(float $tdn): array
    {
        // 1. Digestible Energy (Mcal/kg)
        $de = ($tdn / 100) * 4.409;

        // 2. Metabolizable Energy (Mcal/kg)
        $me = $de * 0.82;

        // 3. Net Energy for Lactation (Mcal/kg)
        // Simplified: NEl = 0.10 * TDN(%) - 0.19 (Variant) OR 0.64 * ME
        // NRC 2001: NEl = 0.0245 * TDN(%) - 0.12 (For maintenance level intake)
        // Common approximation:
        $nel = ($tdn * 0.0245) - 0.12;

        // 4. Net Energy for Maintenance (Mcal/kg)
        $nem = (1.37 * $me) - (0.138 * pow($me, 2)) + (0.0105 * pow($me, 3)) - 1.12;

        // 5. Net Energy for Gain (Mcal/kg)
        $neg = (1.42 * $me) - (0.174 * pow($me, 2)) + (0.0122 * pow($me, 3)) - 1.65;

        return [
            'de' => max(0, $de),
            'me' => max(0, $me),
            'nel' => max(0, $nel),
            'nem' => max(0, $nem),
            'neg' => max(0, $neg)
        ];
    }

    /**
     * Estimate missing parameters for ruminant calculation.
     * Specifically fills TDN if ADF is present, and derives NE systems.
     */
    public function prepareIngredients(array $ingredients): array
    {
        foreach ($ingredients as &$ing) {
            // Find nutrients
            $nutrients = $ing['nutrients'] ?? [];

            // Normalize keys to lowercase
            $nMap = [];
            foreach ($nutrients as $k => $v) {
                // Handle array structure from DB vs flat array from other sources
                $key = is_array($v) ? ($v['nutrient_key'] ?? $k) : $k;
                $val = is_array($v) ? ($v['value'] ?? 0) : $v;
                $nMap[strtolower($key)] = $val;
            }

            // check DM (Dry Matter)
            $dm = $nMap['dm'] ?? 100; // Default to 100% if missing
            $ing['dm'] = $dm;

            // Check TDN
            if (!isset($nMap['tdn']) && isset($nMap['adf'])) {
                $nMap['tdn'] = $this->calculateTDNfromADF($nMap['adf']);
            }
            // Ensure TDN is set in flat map for energy calc
            $tdn = $nMap['tdn'] ?? 0;

            // Calculate Energy Values if TDN exists
            if ($tdn > 0) {
                $energies = $this->calculateEnergyValues($tdn);
                // Merge energies into nMap if not already set (don't overwrite lab data)
                foreach ($energies as $k => $v) {
                    if (!isset($nMap[$k])) {
                        $nMap[$k] = $v;
                    }
                }
            }

            // Sync back to ingredients structure
            // If it came as ['nutrients' => ['tdn' => 50]], simpler to just add keys
            // But FormulatorService expects nutrients array or flatten logic.
            // We will push these new values into $ing['nutrients']
            foreach ($nMap as $k => $v) {
                $ing['nutrients'][$k] = $v;
            }

            // Convert Price to DM Basis
            // Convert Price to DM Basis
            $price = $ing['price'] ?? $ing['default_price'] ?? 0;
            if ($dm > 0) {
                $ing['price_dm'] = $price / ($dm / 100);
            } else {
                $ing['price_dm'] = $price;
            }
        }
        return $ingredients;
    }

    /**
     * Calculate dynamic nutrient requirements based on animal stats.
     */
    public function calculateDynamicRequirements(array $stats, $subtype, array $currentReqs): array
    {
        $bw = floatval($stats['body_weight'] ?? 0);
        $adg = floatval($stats['daily_gain'] ?? 0);
        $my = floatval($stats['milk_yield'] ?? 0);

        if ($bw <= 0)
            return $currentReqs;

        // 1. Dry Matter Intake (DMI Max)
        // Estimation: 2% BW (Maint) + 0.1 * Yield
        // Or roughly 3% BW for high production
        $dmi_max = ($bw * 0.02) + ($my * 0.1) + ($adg * 1.5);

        // Ensure reasonable bounds (min 1% bw, max 4% bw)
        $dmi_max = max($bw * 0.01, min($bw * 0.04, $dmi_max));

        $currentReqs['dmi_max'] = $dmi_max;

        // 2. Net Energy for Maintenance (NEm)
        // NEm (Mcal/day) = 0.080 * BW^0.75
        $nem = 0.080 * pow($bw, 0.75);
        $currentReqs['nem_min'] = $nem;

        // 3. Net Energy for Gain (NEg)
        // Simple approx: NEg (Mcal/day) approx 4-5 Mcal per kg gain depending on fat
        // Using average 4.5 Mcal/kg gain
        if ($adg > 0) {
            $neg = 4.5 * $adg;
            $currentReqs['neg_min'] = $neg;
        }

        // 4. Net Energy for Lactation (NEl)
        // NEl (Mcal/day) = (0.0929 * Fat% + 0.3512) * Yield
        // Assuming 3.5% fat => 0.68 Mcal/kg roughly, plus maintenance?
        // Actually NEl usually replaces NEm in lactating cows system, but let's keep them additive or separate depending on model.
        // For simplicity: NEl_total = NEm + Production_Energy
        // Or we treat NEL as the single energy unit for lactating cows.
        // Let's explicitly require NEl for the milk portion.
        if ($my > 0) {
            // NEl required for production
            $nel_prod = 0.74 * $my;
            // Total NEl required (Maint + Prod)
            // NEl_maint = 0.08 * BW^0.75 (Same as NEm but expressed in NEl system)
            $nel_maint = 0.08 * pow($bw, 0.75);

            $currentReqs['nel_min'] = $nel_prod + $nel_maint;
        }

        // 5. Convert to Nutrient Density (Concentration)
        // Since the solver optimizes for a mix (percentage/1kg), we must define requirements as Density (Value per kg of feed).
        // Assumes the animal consumes DMI_max.

        $reqs = $currentReqs;

        // DMI Max constraint is not directly enforceable in % solver, but used for density calc.
        // We can optionally add a "Min Energy Density" constraint.

        if (isset($nem)) {
            // Mcal/day -> Mcal/kg
            $reqs['nem_min'] = $nem / $dmi_max;
        }

        if (isset($neg)) {
            $reqs['neg_min'] = $neg / $dmi_max;
        }

        if (isset($nel_prod) || isset($nel_maint)) {
            $totalNel = ($nel_prod ?? 0) + ($nel_maint ?? 0);
            $reqs['nel_min'] = $totalNel / $dmi_max;
        }

        // Also update standard % requirements if needed? 
        // e.g. Protein is usually %, but if we have absolute protein needs (g/day), we can convert too.
        // For Phase 2, let's stick to Energy Systems primarily as requested.

        return $reqs;
    }

    /**
     * Convert formulation results back to As-Fed basis
     */
    public function convertResultsToAsFed(array $mix): array
    {
        foreach ($mix as &$item) {
            $dm = $item['dm_percentage'] ?? 100;
            if ($dm > 0) {
                // Weight_AsFed = Weight_DM / (DM/100)
                $item['weight_kg_as_fed'] = $item['weight_kg'] / ($dm / 100);
            } else {
                $item['weight_kg_as_fed'] = $item['weight_kg'];
            }
        }
        return $mix;
    }
}
