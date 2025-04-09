<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\GrantingMotiveRequest;
use App\Http\Resources\Materiels\GrantingMotiveResource;
use App\Http\Resources\Materiels\GrantingResource;
use App\Models\Materiels\Granting;
use App\Models\Materiels\GrantingMotive;

class GrantingMotiveController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return [
            "status"=>true,
            "message"=>"Tous les Motifs.",
            "granting_motives"=>GrantingMotiveResource::collection(GrantingMotive::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(GrantingMotiveRequest $request)
    {
        $motive = GrantingMotive::create($request->all());
        return [
            "status"=>true,
            "message"=>"Motif enregistré avec succès.",
            "granting_motive"=>new GrantingMotiveResource($motive),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(GrantingMotive $granting_motive)
    {
        return [
            "status"=>true,
            "message"=>"Motif trouvé.",
            "granting_motive"=>new GrantingMotiveResource($granting_motive),
            "grantings"=>GrantingResource::collection($granting_motive->grantings)
        ];
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(GrantingMotiveRequest $request, GrantingMotive $granting_motive)
    {
        $granting_motive->update($request->validated());
        return [
            "status"=>true,
            "message"=>"Motif mis à jour avec succès.",
            "granting_motive"=>new GrantingMotiveResource($granting_motive),
        ];
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(GrantingMotive $granting_motive)
    {
        GrantingMotive::onlyTrashed()->forceDelete();
        $granting_motive->forceDelete();

        return [
            "status"=>true,
            "message"=>"Motif retiré,avec succès",
        ];
    }
}
