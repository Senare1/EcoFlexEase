<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Department extends Model
{
    use HasUuids,SoftDeletes;
    protected $fillable = [
        "name",
        "phone",
        "attributes"
    ];

    /**
     * Get its partitions
     */
    public function partitions(){
        return $this->hasMany(Partition::class);
    }

    /**
     * Get it manager
     */
    public function manager(){
        return $this->belongsTo(User::class);
    }

    /**
     * Get its grantings
     */
    public function grantings(){
        return $this->morphMany(Granting::class,"beneficiary");
    }

    }
