<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Document extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "title",
        "path",
        "type",
        "granting_motive_id"
    ];

    /***
     * Get it motive
     */
    public function motive(){
        return $this->belongsTo(GrantingMotive::class);
    }
}
