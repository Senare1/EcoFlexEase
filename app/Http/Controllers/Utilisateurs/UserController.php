<?php

namespace App\Http\Controllers\Utilisateurs;

use App\Http\Controllers\Controller;
use App\Http\Requests\Utilisateurs\RegisterRequest;
use App\Http\Requests\Utilisateurs\UserRequest;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\OccupationResource;
use App\Http\Resources\Materiels\OfficeResource;
use App\Http\Resources\Utilisateurs\UserResource;
use App\Mail\UserMail;
use App\Models\Materiels\Occupation;
use App\Models\Utilisateurs\User;
use Illuminate\Support\Str;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     */

    public function index()
    {
        return response()->json([
            'status' => true,
            'message' => 'Succès',
            'users' => UserResource::collection(User::all()),
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RegisterRequest $request)
    {
        //Create user with invitation token
        $token = Str::random(40);

        //Define a default password
        $pass = "password";

        //Create user with the default pass
        $user = User::create([
            ...$request->validated(),
            "password"=>$request->password ?? $pass
        ]);

        // $user->invitation_token = $token;
        // $user->save();

        //Send the mail to user
        // Mail::to($user->email)->send(new UserMail($user));

        return response()->json([
            "status"=>true,
            "message"=>"Agent ajouté avec succès.",
            "role"=>$user->role->name
        ],200);
    }

    public function show(User $user)
    {
        if (!$user) {
            return response()->json([
                "status" => false,
                "message" => "Utilisateur non trouvé"
            ], 404);
        }

        // Charger les octrois
        $user->load("grantings");

        //Charger les occupations
        $user->load("occupations");



        $occupations = $user?->occupations;

        // Récupérer les octrois actuels
        $grantings = $user->grantings()->where('is_actual', true)->get();

        // Récupérer les matériels
        $materials = $grantings?->map->material;
        $offices = $occupations?->map->office;

        $user->load("grantings");
        return response()->json([
            "status"=>true,
            "message"=>"Agent trouvé avec succès.",
            "user"=>new UserResource($user),
            "grantings"=> GrantingResource::collection($grantings),
            "all_grantings"=> GrantingResource::collection($user->grantings),
            "materials" => MaterialResource::collection($materials),
            "occupations" => OccupationResource::collection($user->occupations),
            "offices" => OfficeResource::collection($offices)
        ],200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, User $user)
    {
        $user->update($request->all());
        return response()->json([
            "status"=>true,
            "message"=>"Agent mis à jour avec succès.",
            "user"=>$user
        ],200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();
        return response()->json([
            "status"=>true,
            "message"=>"Agent retiré avec succès.",
        ],200);
    }

    public function getInventories(){
        $inventories = "";
    }
}
