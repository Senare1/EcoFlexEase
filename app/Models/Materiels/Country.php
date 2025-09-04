<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Country extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "name","countryCode","language","attributes",
    ];

    /**
     * Get it affiliate
     */
    public function affiliate(){
        return $this->belongsTo(Affiliate::class);
    }

    /**
     * Get its towns
     */
    public function towns(){
        return $this->hasMany(Town::class);
    }
}
