<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Department extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['name','email','phone_number','manager_id','description','attributes'];

    /**
     * Method to get the partitions of the department
     */
    public function partitions()
    {
        return $this->hasMany(Partition::class);
    }

    /**
     * Method to get the manager of the department
     */
    public function manager()
    {
        return $this->hasManyThrough(User::class, Partition::class, 'department_id', 'id', 'id', 'manager_id');
    }

    /**
     * Method to get the agencies through partitions
     */
    public function agencies()
    {
        return $this->hasManyThrough(Agency::class, Partition::class, 'department_id', 'id', 'id', 'agency_id');
    }

    /**
     * Method to get the offices through partitions
     */
    public function offices()
    {
        return $this->hasManyThrough(Office::class, Partition::class, 'department_id', 'partition_id', 'id', 'id');
    }
}
