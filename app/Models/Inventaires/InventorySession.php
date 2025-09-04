<?php

namespace App\Models\Inventaires;

use App\Models\Materiels\Material;
use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class InventorySession extends Model
{
    use HasUuids,SoftDeletes;

    protected $fillable = [
        "name",
        "start_date",
        "end_date",
        "goals",
        "is_closed",
        "chief_id",
        "attributes"
    ];

    /**
     * Get its inventories
     */
    public function inventories(){
        return $this->hasMany(Inventory::class);
    }

    public function chief(){
        return $this->belongsTo(User::class,"chief_id");
    }


    //Get the materials inventoried while the inventory's session
    public function materialsInventoried()
    {
        return $this->hasManyThrough(Material::class, Inventory::class, 'inventory_session_id', 'id', 'id', 'material_id');
    }

    /**
     * Get the inventory clerks
     */
    public function inventoryClerks()
    {
        return $this->hasManyThrough(User::class,
            Inventory::class,
            'session_id',
            'id',
            'id',
            'inventor_id')
            ->distinct();
    }

}
