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
        Schema::create('formulations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('animal_subtype_id')->nullable()->constrained('animal_subtypes')->nullOnDelete();
            $table->string('name');
            $table->decimal('total_weight', 10, 3)->default(1000); // in kg (1 ton)
            $table->decimal('total_cost', 10, 4)->default(0);
            $table->timestamps();
        });

        Schema::create('formulation_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('formulation_id')->constrained()->cascadeOnDelete();
            $table->string('ingredient_name');
            $table->decimal('percentage', 5, 2);
            $table->decimal('weight_kg', 10, 2);
            $table->decimal('cost', 10, 4);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('formulation_items');
        Schema::dropIfExists('formulations');
    }
};
