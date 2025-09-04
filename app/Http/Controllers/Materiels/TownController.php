<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\TownRequest;
use App\Http\Resources\Materiels\AgencyResource;
use App\Http\Resources\Materiels\TownResource;
use App\Models\Materiels\Town;

class TownController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return [
            "status"=>true,
            "message"=>"success.",
            "towns"=>TownResource::collection(Town::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(TownRequest $request)
    {
        $town = Town::create($request->all());
        return [
            "status"=>true,
            "message"=>"Ville ajoutée avec succès.",
            "town"=>new TownResource($town),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Town $town)
    {
        //load its agencies
        $town->load(['agencies']);

        return response()->json([
            "status"=>true,
            "message"=>"Ville trouvée.",
            "town"=>new TownResource($town),
            "agencies" => AgencyResource::collection($town->agencies)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Town $town, TownRequest $request)
    {
        $town->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Ville mise à jour avec succès.",
            "town"=>new TownResource($town),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Town $town)
    {
        Town::onlyTrashed()->forceDelete();
        $town->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Ville retirée avec succès."
        ]);
    }
}
