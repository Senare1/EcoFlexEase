<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Office extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "number",
        "address",
        "partition_id",
        "attributes"
    ];

    /**
     * Get it partition
     */
    public function partition(){
        return $this->belongsTo(Partition::class);
    }


    /**
     * Get its occupations
     */
    public function occupations(){
        return $this->hasMany(Occupation::class);
    }
    /**
     * Get its grants received
    */
    public function grantings(){
        return $this->morphMany(Granting::class,"beneficiary");
    }

    /**
     * Get its employees
     */
    public function users()
    {
        return $this->belongsToMany(User::class, 'occupations', 'office_id', 'user_id')
            ->withPivot('startDate', 'endDate', 'isActual');
    }

    public function currentUsers()
    {
        return $this->users()->wherePivot('isActual', true);
    }
}
