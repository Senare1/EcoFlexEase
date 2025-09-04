<?php

namespace App\Models\Materiels;

use App\Models\Inventaires\Inventory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Material extends Model
{
    use HasUuids,SoftDeletes;

    /**
     * Define the fillable fields
    */
    protected $fillable = [
        'designation_name',
        "status",
        'state',
        "material_model_id",
        "code_immobilisation",
        "localisation",
        "url_photo",
        "acquiry_date",
        "acquiry_value",
        'image_top',
        'image_down',
        'image_left',
        'image_right',
    ];

    /**
     * Get all inventories
     */
    public function inventories(){
        return $this->hasMany(Inventory::class);
    }

    /**
     * Get the model of the material
     */
    public function materialModel(){
        return $this->belongsTo(MaterialModel::class);
    }

    /**
     * Get all grantings
     */
    public function grantings()
    {
        return $this->hasMany(Granting::class);
    }

    public function currentGranting()
    {
        return $this->hasOne(Granting::class)
            ->where('is_actual', true);
    }
}
