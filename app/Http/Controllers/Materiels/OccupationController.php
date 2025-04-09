<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\OccupationRequest;
use App\Http\Resources\Materiels\OccupationResource;
use App\Models\Materiels\Occupation;
use App\Models\Utilisateurs\User;
use Carbon\Carbon;

class OccupationController extends Controller
{
    /**
     * Afficher toutes les occupations.
     */
    public function index()
    {
        return response()->json([
            "status" => true,
            "message" => "Liste des occupations récupérée avec succès.",
            "occupations" => OccupationResource::collection(Occupation::all()),
        ]);
    }

    /**
     * Créer une nouvelle occupation.
     */
    public function store(OccupationRequest $request)
    {
        $occupation = Occupation::create($request->validated());

        return response()->json([
            "status" => true,
            "message" => "Affectation effectuée avec succès.",
            "occupation" => new OccupationResource($occupation),
        ], 201);
    }

    /**
     * Afficher une occupation spécifique.
     */
    public function show(Occupation $occupation)
    {
        $occupation->load(["agent", "office"]);

        return response()->json([
            "status" => true,
            "message" => "Occupation trouvée.",
            "occupation" => new OccupationResource($occupation),
        ]);
    }

    /**
     * Mettre à jour une occupation.
     */
    public function update(Occupation $occupation, OccupationRequest $request)
    {
        $occupation->update($request->validated());

        return response()->json([
            "status" => true,
            "message" => "Affectation mise à jour avec succès.",
            "occupation" => new OccupationResource($occupation),
        ]);
    }

    /**
     * Supprimer une occupation.
     */
    public function destroy(Occupation $occupation)
    {
        Occupation::onlyTrashed()->forceDelete();
        $occupation->forceDelete();

        return response()->json(["status"=>true,"message"=>"Occupation retirée avec succès."]);
    }

    /**
     * Re-assign user or office
     */
    public function reAssign(OccupationRequest $request)
    {
        //Get the user
        $user = User::find("id",$request->user_id);

        //Get user old occupation
        if($user){
            $old_occupation = $user->occupations->where("isActual",true);

        }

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
            "isActual" => true
        ]);
        return response()->json([
            "status"=>true,
            "message"=>"Ré-affectation effectuée avec succès",
            "re_assignings"=>new  OccupationResource($occupation)
        ]);
    }
}
