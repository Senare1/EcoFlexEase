<?php

namespace App\Models\Utilisateurs;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use App\Models\Inventaires\Inventory;
use App\Models\Materiels\Granting;
use App\Models\Materiels\Material;
use App\Models\Materiels\Occupation;
use App\Models\Utilisateurs\Role;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens,HasUuids;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'fullName',
        'registerNumber',
        'email',
        'role_id',
        'password',
        'invitation_token',
        'attributes',
    ];

    /**
     * Get the user role
     */
    public function role(){
        return $this->belongsTo(Role::class);
    }

    /**
     * Get the offices occupied
     */
    public function occupations(){
        return $this->hasMany(Occupation::class,"user_id");
    }

    /**
     * Get its grants received
     */
    public function grantings(){
        return $this->morphMany(Granting::class,"beneficiary");
    }

    /**
     * Get its inventories
     */
    public function inventories(){
        return $this->hasMany(Inventory::class,"inventor_id");
    }

    /**
     * Get his materials
     */
    public function materials(){
        return $this->morphMany(Material::class,"owner");
    }

    /**
     * Check the role of user
     */
    public function hasRole(String $role) :bool {
        return $this->role()->where('name', $role)->exists();
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
