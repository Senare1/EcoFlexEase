<?php

namespace App\Http\Controllers\Utilisateurs;

use App\Http\Controllers\Controller;
use App\Http\Requests\Utilisateurs\LoginRequest;
use App\Http\Resources\Utilisateurs\UserResource;
use App\Models\Utilisateurs\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;

class AuthController extends Controller
{
    /**
     * Method for login a new user.
     */
    public function login(LoginRequest $request)
    {
        try {
             // Verify if this email exists in the base
            $user = User::where("email",$request->email)->first();
            if(!$user || !Hash::check($request->password, $user->password)){
                return response()->json([
                    "status"=>false,
                    "message"=>"Informations invalides.",
                ],401);
            }
            // Clear existing tokens for a fresh session
            $user->tokens()->delete();

            // Create access and refresh tokens
            $accessToken = $user->createToken('access_token', ['*'], Carbon::now()->addDays(1))->plainTextToken;

            return response()->json( [
                "status"=>true,
                "message"=>"Connexion réussie.",
                "user"=>$user,
                "role"=>$user->role->name,
                "access_token"=>$accessToken,
            ],200);

        } catch (\Throwable $th) {
            //throw $th;
        }

    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json([
            'message' => 'Logged out successfully'
        ], 200);
    }


    /**
     * Set the user password
     */
    public function setPassWord(Request $request) {
        $request->validate([
            'email'=>"email",
            'password' => 'required|min:6|confirmed',
        ]);

        $user = Auth::user();
        $user->password = $request->password;
        $in_user = User::where("email",$user->email)->first();

        //Delete token after using
        $in_user->save();

        return response()->json([
            "status"=>true,
            'message' => 'Mot de passe défini avec succès'
        ]);
    }

    /**
     * Verify if SPA must redefine the password
     */
    public function me(Request $request){
        return response()->json([
            'user' => new UserResource($request->user()),
        ],200);
    }

    public function isValideToken(Request $request){
        $token = $request->token;
        if(!$token){
            return response()->json([
                'status'=>false,
                'message'=>'Token invalide'
            ],404);
        }
        return response()->json([
            'status'=>true,
            'message'=>'Token utilisable',
        ],404);
    }
}
