<?php

use App\Http\Controllers\commons\CommonController;
use App\Http\Controllers\Inventaires\InventoryController;
use App\Http\Controllers\Inventaires\InventorySessionController;
use App\Http\Controllers\Materiels\AffiliateController;
use App\Http\Controllers\Materiels\AgencyController;
use App\Http\Controllers\Materiels\CategoryController;
use App\Http\Controllers\Materiels\CountryController;
use App\Http\Controllers\Materiels\DepartmentController;
use App\Http\Controllers\Materiels\DocumentController;
use App\Http\Controllers\Materiels\GrantingController;
use App\Http\Controllers\Materiels\GrantingMotiveController;
use App\Http\Controllers\Materiels\MaterialController;
use App\Http\Controllers\Materiels\MaterialModelController;
use App\Http\Controllers\Materiels\OccupationController;
use App\Http\Controllers\Materiels\OccupationOperationController;
use App\Http\Controllers\Materiels\OfficeController;
use App\Http\Controllers\Materiels\PartitionController;
use App\Http\Controllers\Materiels\SubCategoryController;
use App\Http\Controllers\Materiels\TownController;
use App\Http\Controllers\Utilisateurs\AuthController;
use App\Http\Controllers\Utilisateurs\RoleController;
use App\Http\Controllers\Utilisateurs\UserController;
use Illuminate\Support\Facades\Route;
// Auth routes

//Les routes de la première version

Route::prefix("v1")->group(function(){

    Route::post('/login', [AuthController::class, "login"])->middleware('guest');
    Route::get('/me', [AuthController::class, "me"])->middleware('auth:sanctum');

    // Admin routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/register', [AuthController::class, "register"]);
        Route::apiResource('roles', RoleController::class);
        Route::apiResource('users', UserController::class);
    });

    // Granting manager routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::apiResources([
            'countries' => CountryController::class,
            'towns' => TownController::class,
            'affiliates' => AffiliateController::class,
            'agencies' => AgencyController::class,
            'departments' => DepartmentController::class,
            'partitions' => PartitionController::class,
            'offices' => OfficeController::class,
            'materials' => MaterialController::class,
            'material_models' => MaterialModelController::class,
            'granting_motives' => GrantingMotiveController::class,
            'categories' => CategoryController::class,
            'sub_categories' => SubCategoryController::class,
            'granting_motives' => GrantingMotiveController::class,
            'documents' => DocumentController::class,
            'grantings' => GrantingController::class,
            'occupations' => OccupationController::class,
            'occupation_operations' => OccupationOperationController::class,
        ]);
        Route::post("/re_granting",[GrantingController::class,"reGranting"]);
        Route::get("/getGrantInfo",[CommonController::class,"getGrantInfo"]);
        Route::get("/getChiefInfo",[CommonController::class,"getChiefInfo"]);
        Route::get("/getInventorInfo",[CommonController::class,"getInventorInfo"]);
        Route::get("/agency_materials",[CommonController::class,"commMaterialsForAgency"]);
        Route::get("/search_by_code_immobilisation/{code}",[MaterialController::class,"searchByCodeImmobilisation"]);
    });

    // Chief routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::apiResource('inventories', InventoryController::class);
        Route::apiResource('inventory_sessions', InventorySessionController::class);
    });


    // Inventor routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::apiResources([
            'inventories' => InventoryController::class,
            'inventory_sessions' => InventorySessionController::class,
        ]);
    });

    // Employee routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::apiResources([
            'inventories' => InventoryController::class,
            'inventory_sessions' => InventorySessionController::class,
        ]);
        // Route::get('/inventory_sessions/currentSession',[InventorySessionController::class,"currentSession"]);
    });

    Route::middleware(['auth:sanctum'])->prefix("commons")->group(function(){
        Route::get("/getMaterialAttributes",[CommonController::class,"getMaterialAttributes"]);
        Route::get("/getAffiliateCountries",[CommonController::class,"getAffiliateCountries"]);
        Route::get("/getAgencyTowns",[CommonController::class,"getAgencyTowns"]);
        Route::get("/getMotives",[CommonController::class,"getMotives"]);
        Route::get("/getTypes",[CommonController::class,"getTypes"]);
        Route::get("/getGrantableMaterials",[CommonController::class,"getGrantableMaterials"]);
        Route::get("/getGrantInfo",[CommonController::class,"getGrantInfo"]);
        Route::get("/currentSession",[CommonController::class,"currentSession"]);
        Route::get('/getInventorAllInfo',[CommonController::class,"getInventorAllInfo"]);
        Route::get('/getInventorInfo',[CommonController::class,"getInventorInfo"]);
        Route::get('/getInventoryOptions',[CommonController::class,"getInventoryOptions"]);
        Route::get('/getMaterialWithCodeImmobilisation',[CommonController::class,"getMaterialWithCodeImmobilisation"]);
        Route::get('/chiefStatistique',[CommonController::class,"chiefStatistique"]);
    });

});
