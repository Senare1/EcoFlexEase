<?php

namespace App\Http\Controllers\Inventaires;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventaires\InventorySessionRequest;
use App\Http\Resources\Inventaires\InventoryResource;
use App\Http\Resources\Inventaires\InventorySessionResource;
use App\Models\Inventaires\InventorySession;
use Carbon\Carbon;

class InventorySessionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"Succès.",
            "inventory_sessions"=>InventorySessionResource::collection(InventorySession::all()),
        ]);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(InventorySessionRequest $request)
    {
        //Verify if there are running session
        //Get the last session
        // $session = InventorySession::where("is_closed",false)->first();

        $session = InventorySession::create([
            "start_date"=>$request->start_date,
            "start_date"=>$request->end_date,
            "name"=>$request->name,
            "goals"=>$request->goals,
        ]);

        // //Close this session
        // if($session){
        //     if(!$session->end_date || $session->end_date >= Carbon::now()){
        //         $session->end_date = Carbon::now();
        //         $session->is_closed = true;
        //         $session->save();
        //     }
        // }

        // $inventory_session = InventorySession::create([
        //     "name"=> $request->name,
        //     "start_date" => $request->start_date,
        //     "end_date" => $request->end_date,
        //     "goals" => $request->goals,
        // ]);
        return response()->json([
            "status"=>true,
            "message"=>"Session d'inventaire créee avec succès.",
            "inventory_session"=>new InventorySessionResource($session),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(InventorySession $inventory_session)
    {
        $inventory_session->load("inventories");

        return response()->json([
            "status"=>true,
            "message"=>"Session d'inventaire trouvée avec succès.",
            "inventory_session"=>new InventorySessionResource($inventory_session),
            "inventories" => InventoryResource::collection($inventory_session->inventories),
        ],200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(InventorySessionRequest $request, InventorySession $inventory_session)
    {
        $inventory_session->update($request->validated());

        return response()->json([
            "status"=>true,
            "message"=>"Session d'inventaire mise à jour.",
            "inventory_session"=>new InventorySessionResource($inventory_session),
        ],200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(InventorySession $inventory_session)
    {
        InventorySession::onlyTrashed()->forceDelete();
        $inventory_session->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Session d'inventaire retirée avec succès.",
        ],204);
    }
}
