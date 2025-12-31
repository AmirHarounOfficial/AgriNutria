<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use App\Models\User;
use App\Models\AnimalCategory;
use App\Models\AnimalSubtype;
use App\Models\NutrientRequirement;
use App\Models\RequirementValue;
use App\Models\Ingredient;
use App\Models\IngredientNutrient;
use App\Models\Formulation;
use App\Models\FormulationItem;

class MigrateToMysql extends Command
{
    protected $signature = 'db:migrate-to-mysql';
    protected $description = 'Migrate data from SQLite to MySQL';

    // Define mappings: 'table_name' => ['old_column' => 'new_column']
    protected $columnMappings = [
        'requirement_values' => [
            'min_value' => 'value',
        ],
    ];

    public function handle()
    {
        // Force default connection to mysql for this command
        config(['database.default' => 'mysql']);

        if (!file_exists(config('database.connections.sqlite_migration.database'))) {
            $this->error('The SQLite source file does not exist at ' . config('database.connections.sqlite_migration.database'));
            return 1;
        }

        $this->info('Starting migration from SQLite to MySQL...');

        // Disable foreign key checks
        DB::connection('mysql')->statement('SET FOREIGN_KEY_CHECKS=0;');

        // Define models to migrate in order of dependency
        $models = [
            User::class,
            AnimalCategory::class,
            AnimalSubtype::class,
            NutrientRequirement::class,
            RequirementValue::class,
            Ingredient::class,
            IngredientNutrient::class,
            Formulation::class,
            FormulationItem::class,
        ];

        foreach ($models as $modelClass) {
            $this->migrateModel($modelClass);
        }

        // Re-enable foreign key checks
        DB::connection('mysql')->statement('SET FOREIGN_KEY_CHECKS=1;');

        $this->info('Migration completed successfully!');
    }

    private function migrateModel($modelClass)
    {
        $model = new $modelClass();
        $table = $model->getTable();

        $this->info("Migrating table: {$table}");

        // Get target columns
        $targetColumns = Schema::connection('mysql')->getColumnListing($table);

        // Truncate target table
        DB::connection('mysql')->table($table)->truncate();

        // Fetch data from SQLite
        $data = DB::connection('sqlite_migration')->table($table)->get();

        if ($data->isEmpty()) {
            $this->warn("No data found for table: {$table}");
            return;
        }

        // Insert into MySQL
        $count = 0;
        foreach ($data->chunk(100) as $chunk) {
            $arrayData = $chunk->map(function ($item) use ($targetColumns, $table) {
                $itemArray = (array) $item;

                // Apply column mappings
                if (isset($this->columnMappings[$table])) {
                    foreach ($this->columnMappings[$table] as $old => $new) {
                        // If old key exists and new key doesn't (or is null), map it
                        if (array_key_exists($old, $itemArray)) {
                            // Use old value for new key
                            $itemArray[$new] = $itemArray[$old];
                        }
                    }
                }

                // Filter keys that exist in target columns
                return array_intersect_key($itemArray, array_flip($targetColumns));
            })->toArray();

            DB::connection('mysql')->table($table)->insert($arrayData);
            $count += count($arrayData);
        }

        $this->info("Migrated {$count} records to {$table}");
    }
}
