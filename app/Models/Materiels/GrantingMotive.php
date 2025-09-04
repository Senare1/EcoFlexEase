<?php

namespace App\Models\Materiels;

use App\Models\Materiels\Document;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class GrantingMotive extends Model
{
    use HasUuids,SoftDeletes;
    protected $fillable = [
        "name",
        "description",
        "attributes"
    ];

    /**
     * Get its documents
     */
    public function documents(){
        return $this->hasMany(Document::class);
    }

    /**
     * Get its grantings
     */
    public function grantings(){
        return $this->hasMany(Granting::class);
    }
}


