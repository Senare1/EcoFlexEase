<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Partition extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['name','email','phone_number','manager_id','department_id','agency_id','description','attributes'];

    /**
     * Method to get the department of the partition
     */
    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    /**
     * Method to get the agency of the partition
     */
    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    /**
     * Method to get the offices of the partition
     */
    public function offices()
    {
        return $this->hasMany(Office::class);
    }
}
