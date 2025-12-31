<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/animals', [\App\Http\Controllers\AnimalController::class, 'index']);
Route::get('/animals/subtypes/{id}', [\App\Http\Controllers\AnimalController::class, 'showSubtype']);
Route::get('/ingredients', [\App\Http\Controllers\IngredientController::class, 'index']);
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/calculate', [\App\Http\Controllers\FormulationController::class, 'calculate']);
    Route::post('/formulations', [\App\Http\Controllers\FormulationController::class, 'store']);
    Route::post('/export-pdf', [\App\Http\Controllers\FormulationController::class, 'exportPdf']);
    Route::get('/formulations', [\App\Http\Controllers\FormulationController::class, 'index']);
});

// Admin Routes
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/formulations', [\App\Http\Controllers\Admin\FormulationController::class, 'index']);
    // Animals
    Route::get('/animals', [\App\Http\Controllers\Admin\AnimalController::class, 'categories']);
    Route::post('/animals/categories', [\App\Http\Controllers\Admin\AnimalController::class, 'storeCategory']);
    Route::put('/animals/categories/{id}', [\App\Http\Controllers\Admin\AnimalController::class, 'updateCategory']);
    Route::delete('/animals/categories/{id}', [\App\Http\Controllers\Admin\AnimalController::class, 'deleteCategory']);
    Route::post('/animals/subtypes', [\App\Http\Controllers\Admin\AnimalController::class, 'storeSubtype']);
    Route::delete('/animals/subtypes/{id}', [\App\Http\Controllers\Admin\AnimalController::class, 'deleteSubtype']);
    Route::post('/animals/subtypes/{id}/requirements', [\App\Http\Controllers\Admin\AnimalController::class, 'updateRequirements']);

    // Ingredients
    Route::get('/ingredients', [\App\Http\Controllers\Admin\IngredientController::class, 'index']);
    Route::post('/ingredients', [\App\Http\Controllers\Admin\IngredientController::class, 'store']);
    Route::put('/ingredients/{id}', [\App\Http\Controllers\Admin\IngredientController::class, 'update']);
    Route::delete('/ingredients/{id}', [\App\Http\Controllers\Admin\IngredientController::class, 'destroy']);
});
