<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\AffiliateRequest;
use App\Http\Resources\Materiels\AffiliateResource;
use App\Http\Resources\Materiels\AgencyResource;
use App\Models\Materiels\Affiliate;

class AffiliateController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return [
            "status"=>true,
            "message"=>"success.",
            "affiliates"=>AffiliateResource::collection(Affiliate::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AffiliateRequest $request)
    {
        $affiliate = Affiliate::create($request->all());
        return [
            "status"=>true,
            "message"=>"Filiale ajoutée avec succès.",
            "affiliate"=>new AffiliateResource($affiliate),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Affiliate $affiliate)
    {
        //load its agencies
        $agencies = $affiliate->load(['agencies']);



        return response()->json([
            "status"=>true,
            "message"=>"Filiale trouvée.",
            "affiliate"=>new AffiliateResource($affiliate),
            "agencies" => AgencyResource::collection($affiliate->agencies)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Affiliate $affiliate, AffiliateRequest $request)
    {
        $affiliate->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Filiale mise à jour avec succès.",
            "Affiliate"=>new AffiliateResource($affiliate)
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Affiliate $affiliate)
    {
        Affiliate::onlyTrashed()->forceDelete();
        $affiliate->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Filiale retirée avec succès."
        ]);
    }
}
