<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\CountryRequest;
use App\Http\Resources\Materiels\AgencyResource;
use App\Http\Resources\Materiels\CountryResource;
use App\Http\Resources\Materiels\TownResource;
use App\Models\Materiels\Country;

class CountryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return [
            "status"=>true,
            "message"=>"success.",
            "countries"=>CountryResource::collection(Country::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CountryRequest $request)
    {
        $Country = Country::create($request->all());
        return [
            "status"=>true,
            "message"=>"Pays ajouté avec succès.",
            "country"=>new CountryResource($Country),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Country $Country)
    {
        //load its agencies
        $affiliate = $Country->load(['affiliate']);
        $towns = $Country->load(['towns']);
        return response()->json([
            "status"=>true,
            "message"=>"Pays trouvé.",
            "country"=>new CountryResource($Country),
            "affiliate" => new AgencyResource($affiliate),
            "towns"=>new TownResource($towns),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Country $country, CountryRequest $request)
    {
        $country->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Pays mis à jour avec succès.",
            "country"=>new CountryResource($country)
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Country $country)
    {
        Country::onlyTrashed()->forceDelete();
        $country->forceDelete();
        return response()->json([
            "status"=>true,
            "message"=>"Pays retiré avec succès."
        ]);
    }
}
