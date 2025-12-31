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
        Schema::create('ingredients', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category')->nullable(); // e.g., 'Grains', 'Proteins'
            $table->decimal('default_price', 10, 2)->default(0); // Price per unit (e.g., kg)
            $table->string('price_unit')->default('kg');
            $table->timestamps();
        });

        Schema::create('ingredient_nutrients', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ingredient_id')->constrained()->cascadeOnDelete();
            $table->string('nutrient_key');
            $table->decimal('value', 12, 4); // amount
            $table->string('unit')->default('%');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ingredient_nutrients');
        Schema::dropIfExists('ingredients');
    }
};
