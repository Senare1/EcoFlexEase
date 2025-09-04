<?php

namespace App\Http\Controllers\Utilisateurs;

use App\Http\Controllers\Controller;
use App\Http\Requests\Utilisateurs\RoleRequest;
use App\Http\Resources\Utilisateurs\RoleResource;
use App\Models\Utilisateurs\Role;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function index()
    {
        return response()->json([
            "status"=>true,
            'message'=>"Success",
            "roles"=>RoleResource::collection(Role::all()),
        ],200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RoleRequest $request)
    {
        $role = Role::create($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Rôle ajouté avec succès.",
            "role"=>$role
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Role $role)
    {
        return response()->json([
            "status"=>true,
            "message"=>"Role trouvé avec succès.",
            "role"=>$role
        ],200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RoleRequest $request, Role $role)
    {
        $role->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Role mis à jour avec succès.",
            "role"=>$role
        ],200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Role $role)
    {
        $role->delete();
        return response()->json([
            "status"=>true,
            "message"=>"Role retiré avec succès.",
        ],200);
    }
}
