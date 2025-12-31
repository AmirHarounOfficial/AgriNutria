<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ingredient extends Model
{
    protected $guarded = [];

    public function nutrients(): HasMany
    {
        return $this->hasMany(IngredientNutrient::class);
    }
}
