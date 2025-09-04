<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\AgencyRequest;
use App\Http\Resources\Materiels\AgencyResource;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\PartitionResource;
use App\Models\Materiels\Agency;
use App\Models\Materiels\Material;

class AgencyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"success.",
            "agencies"=>AgencyResource::collection(Agency::all()),
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AgencyRequest $request)
    {
        $agency = Agency::create($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Agence ajoutée avec succès.",
            "agency"=>new AgencyResource($agency),
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Agency $agency)
    {
        if (!$agency) {
            return response()->json([
                "status" => false,
                "message" => "Agence non trouvée"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $agency->grantings()->where('is_actual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->map->material;

        $agency->load(["grantings", "partitions"]);

        return response()->json([
            "status"=>true,
            "message"=>"Agence trouvée.",
            "agency"=>new AgencyResource($agency),
            "grantings"=>GrantingResource::collection($grantings),
            "all_grantings"=>GrantingResource::collection($agency->grantings),
            "materials" => MaterialResource::collection($materials),
            "total_materials" => $materials->count(),
            "partitions" => PartitionResource::collection($agency->partitions)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Agency $agency, AgencyRequest $request)
    {
        $agency->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Agence mise à jour avec succès.",
            "agency"=>$agency
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Agency $agency)
    {
        Agency::onlyTrashed()->forceDelete();
        $agency->forceDelete();
        return response()->json([
            "status"=>true,
            "message"=>"Agence retirée avec succès."
        ]);
    }
}

