<!DOCTYPE html>
<html>

<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>{{ $data['animal'] }} Formulation</title>
    <style>
        body {
            font-family: 'DejaVu Sans', sans-serif;
            color: #333;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #2C5F2D;
            padding-bottom: 10px;
        }

        .title {
            font-size: 24px;
            font-weight: bold;
            color: #2C5F2D;
            margin: 0;
        }

        .subtitle {
            font-size: 14px;
            color: #666;
            margin-top: 5px;
        }

        .summary-box {
            background-color: #f0fdf4;
            border: 1px solid #97C93E;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .summary-title {
            font-weight: bold;
            font-size: 18px;
            color: #2C5F2D;
        }

        .cost {
            font-size: 24px;
            font-weight: bold;
            color: #1a1a1a;
            margin-top: 5px;
        }

        table {
            w-th: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 12px;
        }

        th {
            background-color: #2C5F2D;
            color: white;
            padding: 8px;
            text-align: left;
        }

        td {
            border-bottom: 1px solid #ddd;
            padding: 8px;
        }

        .footer {
            text-align: center;
            font-size: 10px;
            color: #999;
            margin-top: 30px;
            position: fixed;
            bottom: 0;
            width: 100%;
        }

        .mode-badge {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 10px;
            font-size: 10px;
            background: #ddd;
        }
    </style>
</head>

<body class="{{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}" {{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'dir="rtl"' : '' }}>
    <style>
        .rtl {
            direction: rtl !important;
            text-align: right !important;
        }

        .rtl table {
            direction: rtl !important;
            text-align: right !important;
        }

        .rtl th,
        .rtl td {
            text-align: right !important;
        }

        .rtl h1,
        .rtl h2,
        .rtl h3,
        .rtl p,
        .rtl div {
            direction: rtl !important;
            text-align: right !important;
        }

        /* Keep header center if desired, or let it flow RTL */
        .rtl .header,
        .rtl .footer {
            text-align: center !important;
        }
    </style>

    @if(isset($data['locale']))
        @php App::setLocale($data['locale']); @endphp
    @endif

    <div class="header">
        <img src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('logo2.png'))) }}"
            style="width: 200px; height: auto; align-self: center;margin-bottom: 30px;" alt="AgriNutria">
        <h1 class="title">{{ $data['animal'] }} {{ 'Formulation' }}</h1>
        <p class="subtitle">{{ __('generated_by') }} AgriNutria • {{ date('Y-m-d H:i') }}</p>
    </div>

    <div class="summary-box {{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}">
        <div class="summary-title">{{ __('formulation_summary') }}</div>
        <div class="cost">{{ number_format($data['total_cost_per_kg'], 4) }} <span
                style="font-size: 14px; font-weight: normal; color: #555;">{{ __('per_kg') }}</span></div>
        @if(isset($data['optimization_mode']))
            <div style="margin-top: 5px;">
                <span class="mode-badge">
                    {{ __('mode') }}: {{ $data['optimization_mode'] === 'automatic' ? __('auto_optimized') : __('manual') }}
                </span>
            </div>
        @endif
    </div>

    @if(!empty($data['animal_stats']['body_weight']))
        <div class="summary-box {{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}">
            <div class="summary-title {{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}">
                {{ __('advanced_ruminant_inputs') }}</div>
            <table width="100%" class="{{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}"
                style="margin-top: 10px; margin-bottom: 0;">
                <tr>
                    @if(!empty($data['animal_stats']['body_weight'])
                        <td>
                            <strong>{{ __('body_weight_kg') }}:</strong> {{ $data['animal_stats']['body_weight'] }}
                        </td>
                    @endif
                    @if(!empty($data['animal_stats']['daily_gain']))
                        <td>
                            <strong>{{ __('target_daily_gain_kg') }}:</strong> {{ $data['animal_stats']['daily_gain'] }}
                        </td>
                    @endif
                    @if(!empty($data['animal_stats']['milk_yield']))
                        <td>
                            <strong>{{ __('milk_yield_l') }}:</strong> {{ $data['animal_stats']['milk_yield'] }}
                        </td>
                    @endif
                </tr>
            </table>
        </div>
    @endif

    <h3>{{ __('ingredient_mix') }}</h3>
    <table width="100%" dir="{{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}">
        <thead>
            <tr>
                <th>{{ __('ingredient') }}</th>
                <th style="text-align: center;">{{ __('percentage_header') }}</th>
                <th style="text-align: center;">{{ __('weight_header') }}</th>
                <th style="text-align: right;">{{ __('cost_contribution') }}</th>
                @php $chunks = array_chunk($data['nutritional_analysis'], 4, true);
                        $totalNutrients = [];
                        $headers = [];
                @endphp
                @foreach ($chunks as $chunk)
                    @foreach ($chunk as $nutrient => $value)
                        <th>{{ $nutrient }}</th>
                        @php
                            $headers[] = $nutrient;
                            $totalNutrients[$nutrient] = 0;
                        @endphp
                    @endforeach
                @endforeach
            </tr>
        </thead>
        <tbody>
            @foreach($data['mix'] as $item)
                <tr style="background-color: #fdfdfd;">
                    <td style="font-weight: bold;">{{ $item['ingredient'] }}</td>
                    <td style="text-align: center;">{{ number_format($item['percentage'], 2) }}%</td>
                    <td style="text-align: center;">
                        {{ $item['weight_kg'] == 0 ? __('not_needed') : number_format($item['weight_kg'], 2) }}
                    </td>
                    <td style="text-align: right;">
                        {{ $item['cost'] == 0 ? __('not_needed') : number_format($item['cost'], 4) }}
                    </td>
                    @php $chunks = $item['nutrients']; @endphp
                        @foreach($headers as $header)
                            <td>@php if(array_key_exists($header, $chunks)) { echo number_format(($chunks[$header] * $item['percentage']) / 100, 2); } else { echo 0; } @endphp</td>
                            @php if(array_key_exists($header, $chunks)) $totalNutrients[$header] += ($chunks[$header] * $item['percentage']) / 100; @endphp
                        @endforeach
                </tr>

            @endforeach
            <tr style="font-weight: bold; background-color: #f0f0f0;">
                <td>{{ __('total') }}</td>
                <td style="text-align: center;">100.00%</td>
                <td style="text-align: center;">1000.00</td>
                <td style="text-align: right;">{{ number_format($data['total_cost_per_kg'], 4) }}</td>
                @foreach ($totalNutrients as $nutrient => $value)
                    <td>{{ $value }}</td>
                @endforeach
            </tr>
        </tbody>
    </table>

    <h3>{{ __('nutritional_analysis_report') }}</h3>
    <table width="100%" dir="{{ str_starts_with($data['locale'] ?? 'en', 'ar') ? 'rtl' : '' }}">
        <thead>
            <tr>
                <th>{{ __('nutrient') }}</th>
                <th style="text-align: center;">{{ __('value') }}</th>
                <th style="text-align: center;">{{ __('requirement') }}</th>
                <th style="text-align: center;">{{ __('status') }}</th>
            </tr>
        </thead>
        <tbody>
            @php
                $analysis = $data['nutritional_analysis'] ?? [];
                $targets = $data['target_nutrients'] ?? [];

                // 1. Identify all unique base keys
                $allKeys = [];

                // Add analysis keys
                foreach (array_keys($analysis) as $k)
                    $allKeys[$k] = $k;

                // Add target keys (normalizing _min/_max)
                foreach ($targets as $k => $v) {
                    $base = str_replace(['_min', '_max'], '', $k);
                    $allKeys[$base] = $base;
                }

                ksort($allKeys);
            @endphp

            @foreach($allKeys as $baseKey)
                @php 
                                    // Get Value
                    $val = $analysis[$baseKey] ?? 0;

                    // Get Requirement (try exact, then min)
                    $reqMin = $targets[$baseKey . '_min'] ?? $targets[$baseKey] ?? null;
                    $reqMax = $targets[$baseKey . '_max'] ?? null;

                    // Skip if no value AND no requirement (shouldn't happen given logic above, but safety)
                    if (!isset($analysis[$baseKey]) && is_null($reqMin) && is_null($reqMax))
                        continue;

                    // Determine Status
                    $status = '-';
                    $color = 'black';

                    if ($reqMin !== null) {
                        if ($val < $reqMin) {
                            $status = __('low');
                            $color = 'red';
                        } else {
                            $status = __('perfect');
                            $color = 'green';
                        }
                    }
                    // Simple max check override if needed (not standard but good for safety)
                    if ($reqMax !== null && $val > $reqMax) {
                        $status = __('high'); // Custom string or just 'high'
                        $color = 'orange';
                    }

                    // Formatting Requirement String
                    $reqString = '-';
                    if ($reqMin !== null && $reqMax !== null) {
                        $reqString = number_format((float) $reqMin, 2) . ' - ' . number_format((float) $reqMax, 2);
                    } elseif ($reqMin !== null) {
                        $reqString = '> ' . number_format((float) $reqMin, 2);
                    } elseif ($reqMax !== null) {
                        $reqString = '< ' . number_format((float) $reqMax, 2);
                    }
                @endphp
                    <tr>
                        <td>{{ ucfirst(str_replace('_', ' ', $baseKey)) }}</td>
                        <td style="text-align: center;">{{ number_format((float) $val, 2) }}</td>
                        <td style="text-align: center;">{{ $reqString }}</td>
                        <td style="text-align: center; color: {{ $color }};">{{ $status }}</td>
                    </tr>
            @endforeach
        </tbody>
    </table>

    <div class="footer">
        AgriNutria Feed Formulation System
    </div>
</body>
</html>
