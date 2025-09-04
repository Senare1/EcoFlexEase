<?php

namespace App\Models\Utilisateurs;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasUuids;

    protected $fillable = ["name","description","attributes"];
    /**
     * Get its users
     */
    public function users(){
        return $this->hasMany(User::class);
    }
}
