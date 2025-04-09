<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\PartitionRequest;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\OfficeResource;
use App\Http\Resources\Materiels\PartitionResource;
use App\Models\Materiels\Partition;

class PartitionController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function index()
    {
        return [
            "status"=>true,
            "message"=>"success.",
            "partitions"=>PartitionResource::collection(Partition::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PartitionRequest $request)
    {
        $partition = Partition::create($request->all());
        return [
            "status"=>true,
            "message"=>"Partition ajoutée avec succès.",
            "partition"=>new PartitionResource($partition),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Partition $partition)
    {

        if (!$partition) {
            return response()->json([
                "status" => false,
                "message" => "Partition non trouvée"
            ], 404);
        }

        // Récupérer les octrois actuels
        $grantings = $partition->grantings()->where('is_actual', true)->get();

        // Récupérer les matériels
        $materials = $grantings->map->material;

        $partition->load(["grantings"]);
        return response()->json([
            "status"=>true,
            "message"=>"Partition trouvée.",
            "partition"=>new PartitionResource($partition),
            "grantings"=> GrantingResource::collection($grantings),
            "all_grantings"=> GrantingResource::collection($partition->grantings),
            "materials" => MaterialResource::collection($materials),
            "offices" => OfficeResource::collection($partition->offices),
            "total_materials" => $materials->count(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Partition $partition, PartitionRequest $request)
    {
        $partition->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Partition mise à jour avec succès.",
            "partition"=>new PartitionResource($partition)
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Partition $partition)
    {
        Partition::onlyTrashed()->forceDelete();
        $partition->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Partition retirée avec succès."
        ]);
    }
}

