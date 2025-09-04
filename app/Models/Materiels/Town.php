<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Town extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = ["name","country_id","postCode","attributes"];

    public function country(){
        return $this->belongsTo(Country::class);
    }

    /**
     * Get its agencies
     */
    public function agencies(){
        return $this->hasMany(Agency::class);
    }
}
