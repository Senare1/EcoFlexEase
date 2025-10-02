<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

//First version API
Route::prefix('v1')->group(function () {

    //Auth Routes
    Route::prefix('auth')->group(function () {
        Route::post('login', [App\Http\Controllers\v1\Auth\AuthController::class, 'login']);
        Route::post('register', [App\Http\Controllers\v1\Auth\AuthController::class, 'register']);
        Route::post('logout', [App\Http\Controllers\v1\Auth\AuthController::class, 'logout'])->middleware('auth:sanctum');
        Route::get('me', [App\Http\Controllers\v1\Auth\AuthController::class, 'me'])->middleware('auth:sanctum');
    });

        // User Routes
    Route::apiResource('users', App\Http\Controllers\v1\User\UserController::class);

    // Profile Routes
    Route::apiResource('profiles', App\Http\Controllers\v1\User\ProfileController::class);

    // Localization Routes
    Route::prefix('localization')->group(function () {
        //Affiliate Routes
        Route::apiResource('affiliates', App\Http\Controllers\v1\Localization\AffiliateController::class);

        //Agency Routes
        Route::apiResource('agencies', App\Http\Controllers\v1\Localization\AgencyController::class);

        //Town Routes
        Route::apiResource('towns', App\Http\Controllers\v1\Localization\TownController::class);

        //Department Routes
        Route::apiResource('departments', App\Http\Controllers\v1\Localization\DepartmentController::class);

        //Partition Routes
        Route::apiResource('partitions', App\Http\Controllers\v1\Localization\PartitionController::class);

        //Office Routes
        Route::apiResource('offices', App\Http\Controllers\v1\Localization\OfficeController::class);

        //Occupation Routes
        Route::apiResource('occupations', App\Http\Controllers\v1\Localization\OccupationController::class);
    });

});

