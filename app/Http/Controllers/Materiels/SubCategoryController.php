<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\SubCategoryRequest;
use App\Http\Resources\Materiels\MaterialModelResource;
use App\Http\Resources\Materiels\SubCategoryResource;
use App\Models\Materiels\SubCategory;

class SubCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"Succès , toutes les sous-catégories",
            "sub_categories"=>SubCategoryResource::collection(SubCategory::all()),
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(SubCategoryRequest $request)
    {
        $sub_category = SubCategory::create($request->validated());
        return response()->json([
            "status"=>true,
            "message"=>"Sous-catégorie ajoutée avec succès.",
            "sub_category"=>new SubCategoryResource($sub_category)
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(SubCategory $sub_category)
    {
        $sub_category->load(["materialModels"]);
        return response()->json([
            "status"=>true,
            "message"=>"Sous-catégorie, trouvée",
            "sub_category"=>new SubCategoryResource($sub_category),
            "material_models"=> MaterialModelResource::collection($sub_category->materialModels),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(SubCategory $sub_category, SubCategoryRequest $request)
    {
        $sub_category->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Sous-catégorie mise à jour avec succès.",
            "sub_category"=>new SubCategoryResource($sub_category),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SubCategory $sub_category)
    {
        SubCategory::onlyTrashed()->forceDelete();
        $sub_category->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Sous-catégorie supprimée avec succès."
        ]);
    }


    public function multipleDestroy(SubCategoryRequest $request)
    {
        $categoryNames = $request->input('name');
        SubCategory::whereIn('name', $categoryNames)->delete();

        return response()->json([
            "status" => true,
            "message" => "Sous-catégories supprimées avec succès."
        ]);
    }



}
