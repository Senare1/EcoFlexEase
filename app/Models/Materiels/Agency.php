<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Agency extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "name",
        "email",
        "town_id",
        "affiliate_id",
        "attributes",
        "manager_id",
    ];

    /**
     * Get it affiliate
     */
    public function affiliate(){
        return $this->belongsTo(Affiliate::class);
    }

    /**
     * Get it affiliate
     */
    public function town(){
        return $this->belongsTo(Town::class);
    }

    /**
     *  Get its partitions
     */
    public function partitions(){
        return $this->hasMany(Partition::class);
    }

    /**
     * Get its received grantings
     */
    public function grantings(){
        return $this->morphMany(Granting::class,"beneficiary");
    }

    /**
     * Get it manager
     */
    public function manager(){
        return $this->belongsTo(User::class);
    }
}
