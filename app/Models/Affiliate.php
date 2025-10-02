<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Affiliate extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['name','manager_id','latitude','longitude','contact_email','contact_phone','website','code','head_office','country','language_id','description','attributes'];

    /**
     * Method to get the towns of the affiliate
     */
    public function towns()
    {
        return $this->hasMany(Town::class);
    }

    /**
     * Method to get the users of the affiliate
     */
    public function users()
    {
        return $this->hasMany(User::class);
    }

    /**
     * Method to get the agencies of the affiliate
     */
    public function agencies()
    {
        return $this->hasMany(Agency::class);
    }

    /**
     * Method to get the manager of the affiliate
     */
    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }
}
