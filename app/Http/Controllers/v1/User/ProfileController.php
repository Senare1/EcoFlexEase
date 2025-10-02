<?php

namespace App\Http\Controllers\v1\User;

use App\Http\Controllers\Controller;
use App\Models\Profil;
use Illuminate\Http\Request;
use App\Helpers\ResponseHelper;
use App\Http\Resources\User\ProfileResource;
use App\Http\Requests\v1\User\StoreProfileRequest;
use App\Http\Requests\v1\User\UpdateProfileRequest;

class ProfileController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $profils = Profil::paginate(10);
        return ResponseHelper::success(
            ProfileResource::collection($profils),
            "List of profils"
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProfileRequest $request)
    {
        $profil = Profil::create($request->validated());
        return ResponseHelper::success(
            new ProfileResource($profil),
            "Profile created successfully",
            201
        );
    }

    /**
     * Display the specified resource.
     */
    public function show(Profil $profil)
    {
        return ResponseHelper::success(
            new ProfileResource($profil),
            "Profile details"
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProfileRequest $request, Profil $profil)
    {
        $profil->update($request->all());
        return ResponseHelper::success(
            new ProfileResource($profil),
            "Profile updated successfully"
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Profil $profil)
    {
        $profil->delete();
        return ResponseHelper::success(
            null,
            "Profile deleted successfully",
            204
        );
    }
}
