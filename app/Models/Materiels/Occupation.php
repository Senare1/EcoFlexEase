<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Occupation extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "startDate",
        "endDate",
        "motive",
        "user_id",
        "office_id",
        "attributes"
    ];

    protected $casts = [
        'attributes' => 'array',
    ];

    /**
     * Get the office associated with this occupation
     */
    public function office()
    {
        return $this->belongsTo(Office::class);
    }

    /**
     * Get the agent (User) who occupies the office
     */
    public function agent()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
