<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class NutrientRequirement extends Model
{
    protected $guarded = [];

    public function subtype(): BelongsTo
    {
        return $this->belongsTo(AnimalSubtype::class, 'animal_subtype_id');
    }

    public function values(): HasMany
    {
        return $this->hasMany(RequirementValue::class, 'nutrient_requirement_id');
    }
}
