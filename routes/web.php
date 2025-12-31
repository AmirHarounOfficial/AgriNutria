<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::post('/login', [\App\Http\Controllers\AuthController::class, 'login']);
Route::post('/register', [\App\Http\Controllers\AuthController::class, 'register']);

Route::middleware('auth:sanctum')->post('/logout', [\App\Http\Controllers\AuthController::class, 'logout']);

Route::middleware('auth:sanctum')->get('/api/user', [\App\Http\Controllers\AuthController::class, 'user']);

// Catch-all for React Router (exclude api routes)
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '^(?!api).*$');
