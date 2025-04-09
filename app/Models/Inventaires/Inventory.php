<?php

namespace App\Models\Inventaires;

use App\Models\Materiels\Material;
use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Inventory extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "inventory_date",
        "observation",
        "material_id",
        "inventory_session_id",
        "material_acquiry_value",
        "code_immobilisation",
        "material_localisation",
        "material_description",
        "material_designation_name",
        "material_acquiry_date",
        'material_label',
        "occupant_id",
        "occupant_type",
        "inventor_id",
        "material_status",
        "material_state",
        'material_image_top',
        'material_image_down',
        'material_image_left',
        'material_image_right',
    ];

    /**
     * Get the session
     */
    public function inventorySession(){
        return $this->belongsTo(InventorySession::class,'inventory_session_id');
    }

    /**
     * Get the material
     */
    public function material(){
        return $this->belongsTo(Material::class,'material_id');
    }

    /**
     * Get the occupant during the inventory
     */
    public function occupant(){
        return $this->morphTo();
    }

    /**
     * Get the inventor's inventory
     */
    public function inventor(){
        return $this->belongsTo(User::class,"inventor_id");
    }

}
