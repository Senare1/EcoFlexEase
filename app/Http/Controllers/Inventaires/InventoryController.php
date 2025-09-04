<?php

namespace App\Http\Controllers\Inventaires;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventaires\InventoryRequest;
use App\Http\Resources\Inventaires\InventoryResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Models\Inventaires\Inventory;
use App\Models\Materiels\Agency;
use App\Models\Materiels\Material;
use App\Models\Materiels\Office;
use App\Models\Materiels\Partition;
use App\Models\Utilisateurs\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class InventoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $user = Auth::user();
        // if(!$user) return response()->json(["status"=>false,"inventories"=>[]]);

        return response()->json([
            "status"=>true,
            "message"=>"Succès.",
            "inventories"=>InventoryResource::collection(Inventory::all()),
        ]);
    }

    /**
     * Retourne le modèle d'occupant en fonction du type
     */
    public function occupant_model($occupant_type)
    {
        return match($occupant_type){
            "offices" => Office::class,
            "agencies" => Agency::class,
            "partitions" => Partition::class,
            "users" => User::class,
            default => null
        };
    }

    // public function store(InventoryRequest $request)
    // {
    //     $user = Auth::user();

    //     if (!in_array(strtolower($user->role->name), ["chef d'inventaire", "chef inventoriste", "inventoriste"])) {
    //         return response()->json(["status" => false, "message" => "Vous n'êtes pas autorisé"], 401);
    //     }




    //     $material = Material::find($request->material_id);

    //     if($material) {
    //         $last_inventory = $material->inventories()->where("is_actual", true)->first();
    //         if ($last_inventory) {
    //             $last_inventory->update([
    //                 "is_actual" => false
    //             ]);
    //         }

    //         //Recupérer le dernier octroi du matériel
    //         $granting = $material->grantings->where('is_actual',true);

    //         $occupant_id = null;
    //         $occupant_type = null;

    //         if($granting) {
    //             $occupant_type = $granting->beneficiary_type;
    //             $occupant_id = $granting->beneficiary_id;
    //         }


    //         $inventory = Inventory::create([
    //             "inventory_date" => $request->inventory_date,
    //             "material_id" => $request->material_id,
    //             "occupant_id" => $occupant_id,
    //             "occupant_type" => $occupant_type,
    //             "inventor_id" => $user?->id,
    //             "inventory_session_id" => $request->inventory_session_id,
    //             "material_status" => $request->material_status,
    //             "material_state" => $request->material_state,
    //             "observation" => $request->observation,
    //             "material_label" => $request->material_label,
    //             "material_model" => $request->material_model,
    //             "material_acquiry_date" => $request->material_acquiry_date,
    //             "material_acquiry_value" => $request->material_acquiry_value,
    //             "code_immobilisation" => $request->code_immobilisation,
    //             "material_localisation" => $request->material_localisation,
    //             "material_description" => $request->material_description,
    //             "material_designation_name" => $request->material_designation_name,
    //             "is_actual" => true,
    //         ]);

    //         if($inventory) {

    //             $images = ['material_image_top', 'material_image_down', 'material_image_left', 'material_image_right'];
    //             foreach ($images as $image) {
    //                 if ($request->hasFile($image)) {
    //                     $fileName = "inventaire_de_materiel_du_".$image .'_' . Carbon::now()->format('Y_m_d_H_i_s') . "." . $request->file($image)->extension();
    //                     $path = $request->file($image)->storeAs('storage/inventories', $fileName);
    //                     $inventory->$image = str_replace('public/', 'storage/', $path);
    //                 }
    //             }
    //             $inventory->save();

    //             return response()->json([
    //                 "status" => true,
    //                 "message" => "Inventaire créé avec succès.",
    //                 "inventory" => new InventoryResource($inventory),
    //             ]);
    //         }

    //     }
    // }

    public function store(InventoryRequest $request)
    {
        $user = Auth::user();

        // Vérification des rôles autorisés
        $allowedRoles = ["chef d'inventaire", "chef inventoriste", "inventoriste"];
        if (!in_array(strtolower($user->role->name), $allowedRoles)) {
            return response()->json([
                "status" => false,
                "message" => "Vous n'êtes pas autorisé"
            ], 401);
        }

        // Validation du matériel
        $material = Material::find($request->material_id);
        if (!$material) {
            return response()->json([
                "status" => false,
                "message" => "Matériel introuvable"
            ], 404);
        }

        // Désactivation du dernier inventaire actuel
        $material->inventories()
                 ->where("is_actual", true)
                 ->update(["is_actual" => false]);

        // Récupération du dernier octroi actuel
        $granting = $material->grantings()
                            ->where('is_actual', true)
                            ->first();

        $occupant_id = null;
        $occupant_type = null;

        if ($granting) {
            $occupant_type = $granting->beneficiary_type;
            $occupant_id = $granting->beneficiary_id;
        }

        // Création du nouvel inventaire
        try {
            $inventory = Inventory::create([
                "inventory_date" => $request->inventory_date,
                "material_id" => $request->material_id,
                "occupant_id" => $occupant_id,
                "occupant_type" => $occupant_type,
                "inventor_id" => $user->id,
                "inventory_session_id" => $request->inventory_session_id,
                "material_status" => $request->material_status,
                "material_state" => $request->material_state,
                "observation" => $request->observation,
                "material_label" => $request->material_label,
                "material_model" => $request->material_model,
                "material_acquiry_date" => $request->material_acquiry_date,
                "material_acquiry_value" => $request->material_acquiry_value,
                "code_immobilisation" => $request->code_immobilisation,
                "material_localisation" => $request->material_localisation,
                "material_description" => $request->material_description,
                "material_designation_name" => $request->material_designation_name,
                "is_actual" => true,
            ]);

            // Gestion des images
            $images = [
                'material_image_top',
                'material_image_down',
                'material_image_left',
                'material_image_right'
            ];

            foreach ($images as $image) {
                if ($request->hasFile($image)) {
                    $fileName = "inventaire_materiel_".$image.'_'.Carbon::now()->format('Y_m_d_H_i_s').'.'.$request->file($image)->extension();
                    $path = $request->file($image)->storeAs('inventories', $fileName);
                    $inventory->$image = str_replace('public/', 'storage/', $path);
                }
            }

            $inventory->save();

            return response()->json([
                "status" => true,
                "message" => "Inventaire créé avec succès",
                "inventory" => new InventoryResource($inventory),
            ]);

        } catch (\Exception $e) {
            return response()->json([
                "status" => false,
                "message" => "Erreur lors de la création: ".$e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Inventory $inventory)
    {
        $inventory->load("material");

        return response()->json([
            "status"=>true,
            "message"=>"Succès.",
            "inventory"=>new InventoryResource($inventory),
            "material"=>new MaterialResource($inventory->material)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(InventoryRequest $request, Inventory $inventory)
    {
        DB::beginTransaction();

        try {
            // 1. Mise à jour des données de base
            $inventory->update($request->validated());

            // 2. Gestion des images
            $images = [
                'material_image_top',
                'material_image_down',
                'material_image_left',
                'material_image_right'
            ];
            $hasImagesUpdated = false;

            foreach ($images as $image) {
                if ($request->hasFile($image)) {
                    // Validation du fichier
                    $request->validate([
                        $image => 'image|mimes:jpeg,png,jpg,gif|max:2048'
                    ]);

                    // Supprimer l'ancienne image si elle existe
                    if ($inventory->$image && Storage::exists(str_replace('storage/', 'public/', $inventory->$image))) {
                        Storage::delete(str_replace('storage/', 'public/', $inventory->$image));
                    }

                    // Enregistrer la nouvelle image avec un nom unique
                    $fileName = "inventaire_du_{$image}_".'_'.now()->format('Y_m_d_H_i_s').'.'.$request->file($image)->extension();
                    $path = $request->file($image)->storeAs('inventories', $fileName);

                    // Mettre à jour le champ correspondant
                    $inventory->$image = str_replace('public/', 'storage/', $path);
                    $hasImagesUpdated = true;
                }
            }

            if ($hasImagesUpdated) {
                $inventory->save();
            }

            DB::commit();

            return response()->json([
                "status" => true,
                "message" => "Inventaire mis à jour avec succès.",
                "inventory" => new InventoryResource($inventory->fresh())
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            Log::error("Material update failed - Material ID: {$inventory->id} - Error: " . $e->getMessage());

            return response()->json([
                "status" => false,
                "message" => "Une erreur est survenue lors de la mise à jour du matériel.",
                "error" => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Inventory $inventory)
    {
        // Tableau des attributs d'image
        $imageAttributes = ['material_image_top', 'material_image_down', 'material_image_left', 'material_image_right'];

        // Parcourir les attributs d'image et supprimer les fichiers correspondants
        foreach ($imageAttributes as $attribute) {
            $imagePath = $inventory->$attribute;

            // Vérifier si le chemin d'image existe et supprimer le fichier
            if ($imagePath && Storage::exists($imagePath)) {
                Storage::delete($imagePath);
            }
        }

        Inventory::onlyTrashed()->forceDelete();
        $inventory->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Inventaire retirée avec succès.",
        ],204);
    }
}
