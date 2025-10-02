<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Agency extends Model
{
    //Fillable fields
    protected $fillable = ['name','email','phone_number','manager_id','town_id','latitude','longitude','address','description','attributes',
    ];
}
