<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MaterialModel extends Model
{
    use HasUuids,SoftDeletes;
    
    protected $fillable = [
        "name",
        "description",
        "sub_category_id",
        "attributes"
    ];

    /**
     * Get it category
     */
    public function sub_category(){
        return $this->belongsTo(SubCategory::class);
    }


    /**
     * Get its materials
     */
    public function materials(){
        return $this->hasMany(Material::class);
    }
}
