<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\DepartmentRequest;
use App\Http\Resources\Materiels\DepartmentResource;
use App\Http\Resources\Materiels\PartitionResource;
use App\Models\Materiels\Department;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return [
            "status"=>true,
            "message"=>"success.",
            "departments"=>DepartmentResource::collection(Department::all()),
        ];
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(DepartmentRequest $request)
    {
        $department = Department::create($request->all());
        return [
            "status"=>true,
            "message"=>"Département ajouté avec succès.",
            "department"=>new DepartmentResource($department),
        ];
    }

    /**
     * Display the specified resource.
     */
    public function show(Department $department)
    {
        $department->load(["partitions"]);
        return response()->json([
            "status"=>true,
            "message"=>"Succès.",
            "department"=>new DepartmentResource($department),
            "partitions"=> PartitionResource::collection($department->partitions)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Department $department, DepartmentRequest $request)
    {
        $department->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Département mis à jour avec succès.",
            "department"=>new DepartmentResource($department),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Department $department)
    {
        Department::onlyTrashed()->forceDelete();
        $department->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Département retiré avec succès."
        ]);
    }
}
