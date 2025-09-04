<?php

namespace App\Models\Materiels;

use App\Models\Utilisateurs\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Partition extends Model
{
    use HasUuids,SoftDeletes;

        protected $fillable = [
            "name",
            "description",
            "department_id",
            "agency_id",
            "attributes"
        ];

        /**
         * Get it agency
         */
        public function agency(){
            return $this->belongsTo(Agency::class);
        }

        public function department(){
            return $this->belongsTo(Department::class);
        }


        /**
         * Get its offices
         */
        public function offices(){
            return $this->hasMany(Office::class);
        }

        /**
         * Get its grants received
         */
        public function grantings(){
            return $this->morphMany(Granting::class,"beneficiary");
        }

        /**
         * Get it manager
         */
        public function manager(){
            return $this->belongsTo(User::class);
        }
}
