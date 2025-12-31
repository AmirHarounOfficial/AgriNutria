<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Formulation;
use Illuminate\Http\Request;

class FormulationController extends Controller
{
    public function index()
    {
        return Formulation::with(['user', 'animalSubtype'])
            ->latest()
            ->paginate(20);
    }
}
