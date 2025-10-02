<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use App\Models\Profil;
use App\Models\Occupation;
use App\Models\Office;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens,HasUuids;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['full_name', 'email','register_number','phone_number', 'password', 'profil_id', 'attributes'];


    /**
     * Method to get the profil of the user
     */
    public function profil()
    {
        return $this->belongsTo(Profil::class);
    }

    /**
     * Method to get the occupations of the user
     */
    public function occupations()
    {
        return $this->hasMany(Occupation::class);
    }

    /**
     * Method to get the current occupation of the user
     */
    public function currentOccupation()
    {
        return $this->hasOne(Occupation::class)->where('is_current', true);
    }

    /**
     * Method to get the offices occupied by the user
     */
    public function offices()
    {
        return $this->hasManyThrough(Office::class, Occupation::class, 'user_id', 'id', 'id', 'office_id');
    }

    /**
     * Method to get the current office occupied by the user
     */
    public function currentOffice()
    {
        return $this->hasOneThrough(Office::class, Occupation::class, 'user_id', 'id', 'id', 'office_id')->where('is_current', true);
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
