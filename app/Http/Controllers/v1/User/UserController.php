<?php

namespace App\Http\Controllers\v1\User;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use App\Helpers\ResponseHelper;
use App\Http\Resources\User\UserResource;
use App\Http\Requests\v1\User\StoreUserRequest;
use App\Http\Requests\v1\User\UpdateUserRequest;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::paginate(10);
        return ResponseHelper::success(
            UserResource::collection($users),
            "List of users"
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request)
    {
        $user = User::create($request->validated());
        return ResponseHelper::success(
            new UserResource($user),
            "User created successfully",
            201
        );

    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        return ResponseHelper::success(
            new UserResource($user),
            "User details"
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user)
    {
        $user->update($request->all());
        return ResponseHelper::success(
            new UserResource($user),
            "User updated successfully"
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();
        return ResponseHelper::success(
            null,
            "User deleted successfully"
        );
    }
}
