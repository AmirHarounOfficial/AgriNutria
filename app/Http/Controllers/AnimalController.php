<?php

namespace App\Http\Controllers;

use App\Models\AnimalCategory;
use App\Models\AnimalSubtype;
use Illuminate\Http\Request;

class AnimalController extends Controller
{
    public function index()
    {
        return AnimalCategory::with('subtypes')->get();
    }

    public function showSubtype($id)
    {
        return AnimalSubtype::with('nutrientRequirements.values')->findOrFail($id);
    }
}
