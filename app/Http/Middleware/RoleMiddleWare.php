<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string $role=null)
    {
        // Vérifie si l'utilisateur est authentifié
        if (!Auth::check()) {
            return response()->json(['message' => 'Non authentifié'], 401);
        }

        // Vérifie si l'utilisateur a le bon rôle
        if (Auth::user()->role->name !== $role) {
            return response()->json(['message' => 'Accès interdit'], 403);
        }

        return $next($request);
    }
}
