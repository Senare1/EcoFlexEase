<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\OccupationRequest;
use App\Http\Resources\Materiels\OccupationResource;
use App\Models\Materiels\Occupation;
use Carbon\Carbon;
use Illuminate\Http\Request;

class OccupationOperationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $re_assignings = Occupation::whereDate('endDate',"<=",Carbon::now());
        return response()->json([
            "status"=>true,
            "message"=>"Ré-affectation trouvée",
            "re_assignings"=> OccupationResource::collection($re_assignings)
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(OccupationRequest $request)
    {
        $old_occupation = $request->oldOccupation;

        $matched_occupation = Occupation::find($old_occupation);

        // Update endDate
        $endDate = $matched_occupation->endDate;
        if(!$endDate || $endDate >= Carbon::now()) $matched_occupation->enddate = Carbon::now();

        // Save old occupation
        $matched_occupation->save();

        //Save a new  affectation
        $occupation = Occupation::create([
            "startDate" => $request->entryDate,
            "endDate" => $request->endDate,
            "user_id" => $request->userId,
            "office_id" => $request->officeId,
        ]);
        return response()->json([
            "status"=>true,
            "message"=>"Ré-affectation effectuée avec succès",
            "re_assignings"=>new  OccupationResource($occupation)
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
