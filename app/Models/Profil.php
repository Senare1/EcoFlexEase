<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Profil extends Model
{
    use HasUuids, HasFactory, SoftDeletes;
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['name','description','attributes'];


    /**
     * Method to get the users of the profil
     */
    public function users()
    {
        return $this->hasMany(User::class);
    }
}
