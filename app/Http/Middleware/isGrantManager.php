<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class isGrantManager
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        //Verify if user is autenticated and have good role
        $user = Auth::user();
        if($user && $user->role->name === strtolower("Employé")){
            return $next($request);
        }
        return response()->json([
            'message' => 'Accès interdit',
            "user"=>$user
        ], 403);
    }
}
