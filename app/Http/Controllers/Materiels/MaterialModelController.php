<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\MaterialModelRequest;
use App\Http\Resources\Materiels\MaterialModelResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Models\Materiels\MaterialModel;
use Illuminate\Http\Request;

class MaterialModelController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"Succès , tous les modèles",
            "material_models"=>MaterialModelResource::collection(MaterialModel::all())
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(MaterialModelRequest $request)
    {
        $material_model = MaterialModel::create($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Modèle ajouté avec succès.",
            "material_model"=>new MaterialModelResource($material_model)
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(MaterialModel $material_model)
    {
        $material_model->load("materials");

        return response()->json([
            "status"=>true,
            "message"=>"Modèle, trouvé",
            "material_model"=>new MaterialModelResource($material_model),
            "materials"=> MaterialResource::collection($material_model->materials)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(MaterialModel $material_model, MaterialModelRequest $request)
    {
        $material_model->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Modèle mis à jour avec succès.",
            "material_model"=>new MaterialModelResource($material_model)
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MaterialModel $material_model)
    {

        MaterialModel::onlyTrashed()->forceDelete();
        $material_model->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Modèle supprimé avec succès."
        ]);
    }


    public function multipleDestroy(MaterialModelRequest $request)
    {
        $modelNames = $request->input('name');
        MaterialModel::whereIn('name', $modelNames)->delete();

        return response()->json([
            "status" => true,
            "message" => "Modèles supprimée avec succès."
        ]);
    }
}

