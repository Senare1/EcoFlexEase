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
                "role"=>$user->role->name,
                "access_token"=>$accessToken,
            ],200);

        } catch (\Throwable $th) {
            //throw $th;
        }

    }
    // public function login(LoginRequest $request)
    // {

    //     try {
    //          // Verify if this email exists in the base
    //         $user = User::where("email",$request->email)->first();
    //         if(!$user || !Hash::check($request->password, $user->password)){
    //             return response()->json([
    //                 "status"=>false,
    //                 "message"=>"Informations invalides.",
    //             ],401);
    //         }

    //         // Clear existing tokens for a fresh session
    //         $user->tokens()->delete();

    //         // Define token expiration times
    //         $accessTokenExpiresAt = Carbon::now()->addDays(1);
    //         $refreshTokenExpiresAt = Carbon::now()->addDays(2);

    //         // Create access and refresh tokens
    //         $accessToken = $user->createToken('access_token', ['*'], $accessTokenExpiresAt)->plainTextToken;
    //         $refreshToken = $user->createToken('refresh_token', ['refresh'], $refreshTokenExpiresAt)->plainTextToken;

    //         return response()->json( [
    //             "status"=>true,
    //             "message"=>"Connexion réussie.",
    //             "role"=>$user->role->name,
    //             "access_token"=>$accessToken,
    //             "refresh_token"=>$refreshToken,
    //         ],200);

    //     } catch (\Throwable $th) {
    //         //throw $th;
    //     }

    // }

    public function refreshToken(Request $request)
    {
        $currentRefreshToken = $request->bearerToken();
        $refreshToken = PersonalAccessToken::findToken($currentRefreshToken);

        if (!$refreshToken || !$refreshToken->can('refresh') || $refreshToken->expires_at->isPast()) {
            return response()->json(['error' => 'Token invalide ou expiré'], 401);
        }

        $user = $refreshToken->tokenable;
        $refreshToken->delete();

        $accessTokenExpiresAt = Carbon::now()->addDays(1);
        $refreshTokenExpiresAt = Carbon::now()->addDays(7);

        $newAccessToken = $user->createToken('access_token', ['*'], $accessTokenExpiresAt)->plainTextToken;
        $newRefreshToken = $user->createToken('refresh_token', ['refresh'], $refreshTokenExpiresAt)->plainTextToken;

        return response()->json([
            'access_token' => $newAccessToken,
            'access_token_expires_at' => $accessTokenExpiresAt,
            'refresh_token' => $newRefreshToken,
            'refresh_token_expires_at' => $refreshTokenExpiresAt,
            'token_type' => 'Bearer',
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'Logged out successfully'], 200);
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

        $in_user->invitation_token = null;
        $in_user->save();

        return response()->json([
            "status"=>true,
            'message' => 'Mot de passe défini avec succès'
        ]);
    }

    /**
     * Get the logged user
     */
    public function me(Request $request){
        return response()->json([
            "status"=>true,
            'user' => new UserResource(Auth::user()),
        ],200);
    }
}
