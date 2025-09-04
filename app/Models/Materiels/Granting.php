<?php

namespace App\Models\Materiels;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Granting extends Model
{
    use HasUuids,SoftDeletes;

        protected $fillable = [
            'material_id',
            "granting_motive_id",
            'beneficiary_id',
            'beneficiary_type',
            'granting_date',
            'expire_date',
            'state',
            'image_top',
            'image_down',
            'image_left',
            'image_right',
            "is_actual",
            "attributes",
        ];

        /**
         * Get it granting motive
         */
        public function grantingMotive(){
            return $this->belongsTo(GrantingMotive::class);
        }

        /**
         * Get the granted material
         */
        public function material()
        {
            return $this->belongsTo(Material::class);
        }


        /**
         * Get the beneficiary of this material
         */
        public function beneficiary()
        {
            return $this->morphTo();
        }
    }
