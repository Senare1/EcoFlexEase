<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Occupation extends Model
{
    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['start_date','end_date','user_id','is_current','reason','office_id','attributes'];

    /**
     * Method to get the user of the occupation
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Method to get the office of the occupation
     */
    public function office()
    {
        return $this->belongsTo(Office::class);
    }

    /**
     * Method to check if the occupation is current
     */
    public function isCurrent()
    {
        return $this->is_current;
    }

    /**
     * Method to mark the occupation as ended
     */
    public function markAsEnded()
    {
        $this->is_current = false;
        $this->end_date = now();
        $this->save();
    }

    /**
     * Method to mark the occupation as current
     */
    public function markAsCurrent()
    {
        $this->is_current = true;
        $this->end_date = null;
        $this->save();
    }

    /**
     * Method to get the duration of the occupation in days
     */
    public function getDurationInDays()
    {
        $endDate = $this->end_date ?? now();
        return $this->start_date->diffInDays($endDate);
    }

    /**
     * Method to get all current occupants of a given office
     */
    public static function getCurrentOccupantsByOffice($officeId){
        return self::where('office_id', $officeId)->where('is_current', true)->with('user')->get()->pluck('user');
    }
}
