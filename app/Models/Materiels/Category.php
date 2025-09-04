<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Category extends Model
{
    use HasUuids,SoftDeletes;
    protected $fillable = ["name","description"];

    public function sub_categories(){
        return $this->hasMany(SubCategory::class);
    }
}
