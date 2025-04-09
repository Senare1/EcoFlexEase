<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Affiliate extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = ["name","country_id","email","attributes"];

    public function country(){
        return $this->belongsTo(Country::class);
    }

    /**
     * Get its agencies
     */
    public function agencies(){
        return $this->hasMany(Agency::class);
    }

    /**
     * Get its grants received
     */
    public function grantings(){
        return $this->morphMany(Granting::class,"benecifiary");
    }

        /**
     * Get it manager
     */
    public function manager(){
        return $this->belongsTo(User::class,'manager_id');
    }
}
