<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\OfficeRequest;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\OccupationResource;
use App\Http\Resources\Materiels\OfficeResource;
use App\Http\Resources\Utilisateurs\UserResource;
use App\Models\Materiels\Office;
use Illuminate\Http\Request;

class OfficeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"success.",
            "offices"=>OfficeResource::collection(Office::all())
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(OfficeRequest $request)
    {
        $office = Office::create($request->validated());
        return response()->json([
            "status"=>true,
            "message"=>"Bureau ajouté avec succès.",
            "office"=>new OfficeResource($office),
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Office $office)
    {
        if (!$office) {
            return response()->json([
                "status" => false,
                "message" => "Bureau non trouvé"
            ], 404);
        }

        //Charger les octrois et occupations
        $office->load(["grantings","occupations"]);

        // Récupérer les octrois actuels
        $grantings = $office->grantings()->where('is_actual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->map->material;

        // Récupérer les occupations
        $occupations = $office->occupations()->where('isActual', true)->get();

        // Récupérer les utilisateurs actuels
        $users = $occupations->map->agent;

        return response()->json([
            "status"=>true,
            "message"=>"Bureau trouvé.",
            "office"=>new OfficeResource($office),
            "grantings" => GrantingResource::collection($grantings),
            "all_grantings" => GrantingResource::collection($office->grantings),
            "materials" => MaterialResource::collection($materials),
            "occupations" => OccupationResource::collection($office->occupations),
            "users" => UserResource::collection($users)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Office $office, OfficeRequest $request)
    {
        $office->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Bureau mis à jour avec succès.",
            "office"=>$office
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Office $office)
    {
        Office::onlyTrashed()->forceDelete();
        $office->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Bureau retiré avec succès."
        ]);
    }
}

