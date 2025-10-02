<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Town extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['name','postal_code','latitude','longitude','affiliate_id','attributes'];


    /**
     * Method to get the affiliate of the town
     */
    public function affiliate()
    {
        return $this->belongsTo(Affiliate::class);
    }

    /**
     * Method to get the agencies of the town
     */
    public function agencies()
    {
        return $this->hasMany(Agency::class);
    }
}
