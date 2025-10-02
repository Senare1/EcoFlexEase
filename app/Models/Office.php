<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Office extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['number','floor','wing','door_number','partition_id','attributes'];

    /**
     * Method to get the partition of the office
     */
    public function partition()
    {
        return $this->belongsTo(Partition::class);
    }

    /**
     * Method to get the occupations of the office
     */
    public function occupations()
    {
        return $this->hasMany(Occupation::class);
    }

    /**
     * Method to get the current occupation of the office
     */
    public function currentOccupation()
    {
        return $this->hasOne(Occupation::class)->where('is_current', true);
    }

    /**
     * Method to get the past occupations of the office
     */
    public function pastOccupations()
    {
        return $this->hasMany(Occupation::class)->where('is_current', false);
    }

    /**
     * Method to get the past occupants of the office
     */
    public function currentOccupants()
    {
        return $this->hasManyThrough(User::class, Occupation::class, 'office_id', 'id', 'id', 'user_id')->where('is_current', true);
    }
    /**
     * Method to get the past occupants of the office
     */
    public function pastOccupants()
    {
        return $this->hasManyThrough(User::class, Occupation::class, 'office_id', 'id', 'id', 'user_id')->where('is_current', false);
    }

    /**
     * Method to get all occupants of the office
     */
    public function occupants()
    {
        return $this->hasManyThrough(User::class, Occupation::class, 'office_id', 'id', 'id', 'user_id');
    }

    /**
     * Method to check if the office is currently occupied
     */
    public function isOccupied()
    {
        return $this->currentOccupation()->exists();
    }

}
