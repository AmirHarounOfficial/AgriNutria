<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AnimalCategory extends Model
{
    protected $guarded = [];

    public function subtypes(): HasMany
    {
        return $this->hasMany(AnimalSubtype::class);
    }
}
