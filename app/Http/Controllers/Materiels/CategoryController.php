<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\CategoryRequest;
use App\Http\Resources\Materiels\CategoryResource;
use App\Http\Resources\Materiels\SubCategoryResource;
use App\Models\Materiels\Category;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            "status"=>true,
            "message"=>"Succès , toutes les catégories",
            "categories"=>CategoryResource::collection(Category::all()),
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CategoryRequest $request)
    {
        $category = Category::create($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Catégorie ajoutée avec succès.",
            "category"=>$category
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        $category->load("sub_categories");
        return response()->json([
            "status"=>true,
            "message"=>"Catégorie, trouvée",
            "category"=>new CategoryResource($category),
            "sub_categories"=> SubCategoryResource::collection($category->sub_categories)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Category $category, CategoryRequest $request)
    {
        $category->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Catégorie mise à jour avec succès.",
            "category"=>$category
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        Category::onlyTrashed()->forceDelete();
        $category->forceDelete();
        return response()->json([
            "status"=>true,
            "message"=>"Catégorie supprimée avec succès."
        ]);
    }


    public function multipleDestroy(CategoryRequest $request)
    {
        $categoryNames = $request->input('name');
        Category::whereIn('name', $categoryNames)->delete();

        return response()->json([
            "status" => true,
            "message" => "Catégories supprimées avec succès."
        ]);
    }



}
