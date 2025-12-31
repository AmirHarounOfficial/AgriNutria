<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Formulation extends Model
{
    protected $guarded = [];

    protected $casts = [
        'nutritional_analysis' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function subtype(): BelongsTo
    {
        return $this->belongsTo(AnimalSubtype::class, 'animal_subtype_id');
    }

    public function items(): HasMany
    {
        return $this->hasMany(FormulationItem::class);
    }
}
