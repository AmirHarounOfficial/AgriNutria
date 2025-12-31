<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('animal_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('animal_subtypes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('animal_category_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->timestamps();
        });

        Schema::create('nutrient_requirements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('animal_subtype_id')->constrained('animal_subtypes')->cascadeOnDelete();
            $table->string('name')->default('Standard');
            $table->integer('min_age_days')->nullable();
            $table->integer('max_age_days')->nullable();
            $table->decimal('min_weight_kg', 8, 3)->nullable();
            $table->decimal('max_weight_kg', 8, 3)->nullable();
            $table->timestamps();
        });

        Schema::create('requirement_values', function (Blueprint $table) {
            $table->id();
            $table->foreignId('nutrient_requirement_id')->constrained('nutrient_requirements')->cascadeOnDelete();
            $table->string('nutrient_key'); // e.g., 'protein', 'lysine'
            $table->decimal('value', 12, 4);
            $table->string('unit')->default('%'); // %, kcal/kg, etc.
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('requirement_values');
        Schema::dropIfExists('nutrient_requirements');
        Schema::dropIfExists('animal_subtypes');
        Schema::dropIfExists('animal_categories');
    }
};
