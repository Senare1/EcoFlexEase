<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SubCategory extends Model
{
    use HasUuids,SoftDeletes;
    protected $fillable = [
        "name",
        "description",
        "category_id"
    ];

    /**
     * Get it category
     */
    public function category(){
        return $this->belongsTo(Category::class);
    }


    /**
     * Get its materials
     */
    public function materialModels(){
        return $this->hasMany(MaterialModel::class);
    }
}
