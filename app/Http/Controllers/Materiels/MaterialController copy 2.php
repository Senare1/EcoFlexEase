<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\MaterialRequest;
use App\Http\Resources\Inventaires\InventoryResource;
use App\Http\Resources\Materiels\MaterialResource;
use App\Http\Resources\Materiels\GrantingResource;
use App\Models\Materiels\Agency;
use App\Models\Materiels\Granting;
use App\Models\Materiels\Material;
use App\Models\Materiels\Office;
use App\Models\Materiels\Partition;
use App\Models\Utilisateurs\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class MaterialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $not_granted = Material::where('is_granted', false)
        ->whereDoesntHave('inventories', function ($query) {
            $query->where('is_actual', true);
        })
        ->get();

        return response()->json([
            "status"=>true,
            "message"=>"Succèss , tous les matériels",
            "materials"=>MaterialResource::collection(Material::all()),
            "not_granted_materials" => MaterialResource::collection($not_granted)
        ],200);
    }


     public function store(MaterialRequest $request)
    {
        //Création du matériel
        $material = Material::create($request->validated());

        //Vérification de la création
        if($material) {
            //Vérifier que des images ont été joins
            $images = ['image_top', 'image_down', 'image_left', 'image_right'];
            //Enregistrement des images
            foreach ($images as $image) {
                if ($request->hasFile($image)) {
                    $fileName = "materiel_du_".$image.'_'. Carbon::now()->format('Y_m_d_H_i_s').".". $request->file($image)->extension();
                    $path = $request->file($image)->storeAs('materials', $fileName);
                    $material->$image = str_replace('public/', 'storage/', $path);
                }
            }
        }
    //Mise à jour des propriétés images du matériel
        $material->save();

        // Vérification de la présence d'un bénéficiaire
        $granting = null;
        $beneficiaryModel = null;

        if ($request->filled(['beneficiary_id', 'beneficiary_type'])) {
            $beneficiaryModel = match ($request->beneficiary_type) {
                "offices" => Office::class,
                "agencies" => Agency::class,
                "partitions" => Partition::class,
                "users" => User::class,
                default => null
            };

            //Verifier le type du beneficiaire
            if ($beneficiaryModel) {
                //Enregistrer l'octroi
                $granting = Granting::create([
                    "beneficiary_id" => $request->beneficiary_id,
                    "beneficiary_type" => $beneficiaryModel,
                    "granting_date" => $request->granting_date ?? Carbon::now(),
                    "expire_date" => $request->expire_date,
                    "material_id" => $material->id,
                    "granting_motive_id" => $request->granting_motive_id,
                    "is_actual"=>true,
                ]);
                //Vérification de l'enregistrement de l'octroi
                if($granting) {
                    $location_name = $this->parents_name($request->beneficiary_type, $request->beneficiary_id);
                    $material->localisation = $this->updateMaterialLocalisation($request->beneficiary_type, ...$location_name);
                    $material->is_granted = true;
                    $material->save();
                }
            }
        }else {
            $material->localisation ? null : $material->localisation = "En stock d'abord";
            $material->save();
        }

        return response()->json([
            "status" => true,
            "message" => "Matériel ajouté avec succès.",
            "material" => new MaterialResource($material),
        ], 201);
    }


    private function updateMaterialLocalisation($occupant_type, ...$location_name): string
    {
        return match ($occupant_type) {
            "agencies" => "{$location_name["agency_name"]}_{$location_name["town_name"]}",
            "partitions" => "{$location_name["agency_name"]}_{$location_name["town_name"]}_{$location_name["partition_name"]}",
            "offices" => "{$location_name["agency_name"]}_{$location_name["town_name"]}_{$location_name["partition_name"]}_{$location_name["office_name"]}_{$location_name["office_address"]}",
            "users" => "{$location_name["agency_name"]}_{$location_name["town_name"]}_{$location_name["partition_name"]}_{$location_name["office_name"]}_{$location_name["office_address"]}_{$location_name["employee_name"]}",
            default => "Localisation inconnue"
        };
    }

    private function parents_name($occupant_type, $occupant_id): array
    {
        if ($occupant_type === "agencies") {
            $agency = Agency::find($occupant_id);
            return [
                "agency_name" => $agency?->name ?? "",
                "town_name" => $agency?->town?->name ?? ""
            ];
        } elseif ($occupant_type === "partitions") {
            $partition = Partition::find($occupant_id);
            return [
                "agency_name" => $partition?->agency?->name ?? "",
                "town_name" => $partition?->agency?->town?->name ?? "",
                "partition_name" => $partition?->name ?? ""
            ];
        } elseif ($occupant_type === "offices") {
            $office = Office::find($occupant_id);
            return [
                "agency_name" => $office?->partition?->agency?->name ?? "",
                "town_name" => $office?->partition?->agency?->town?->name ?? "",
                "partition_name" => $office?->partition?->name ?? "",
                "office_name" => $office?->number ?? "",
                "office_address" => $office?->address ?? ""
            ];
        } elseif ($occupant_type === "users") {
            $employee = User::find($occupant_id);
            $occupation = $employee?->occupations?->where("isActual", true)->first();

            $office = $occupation?->office;
            return [
                "agency_name" => $office?->partition?->agency?->name ?? "",
                "town_name" => $office?->partition?->agency?->town?->name ?? "",
                "partition_name" => $office?->partition?->name ?? "",
                "office_name" => $office?->number ?? "",
                "office_address" => $office?->address ?? "",
                "employee_name" => $employee?->fullName ?? ""
            ];
        }

        return [];
    }


    /**
     * Display the specified resource.
     */
    public function show(Material $material)
    {
        $material->load(['grantings','inventories']);
        $grantings = $material->grantings;
        $current_granting = $grantings->where('is_actual',true)->first();
        $occupant_type_name = $current_granting->beneficiary->name ?? $current_granting->beneficiary->number ?? $current_granting->beneficiary->fullName ?? "Non octroyé";

        return response()->json([
            "status"=>true,
            "message"=>"Matéril, trouvé.",
            "material"=>new MaterialResource($material),
            "occupant_type_name"=>$occupant_type_name,
            "occupant_id"=>$current_granting?->beneficiary_id ?? null,
            "occupant_type"=>$current_granting?->beneficiary_type ?? null,
            "occupantType"=>$this->translateToFrenchName($current_granting?->beneficiary_type),
            "grantings" => GrantingResource::collection($material->grantings),
            "inventories" => InventoryResource::collection($material->inventories),

        ]);
    }

    public function translateToFrenchName($occupant_type){
        if(!$occupant_type) return "Non octroyé";
        return match ($occupant_type) {
            Partition::class=>"Département",
            Office::class=>"Bureau",
            User::class=>"Employé",
            Agency::class=>"Agence",
        };
    }

    /**
     * Chercher les matériels par code immobilisation
     */
    public function searchByCodeImmobilisation($code)
    {
        $material = Material::where('code_immobilisation', $code)->first();

        if ($material) {
            return response()->json([
                "status"=>true,
                "message"=>"Matéril trouvé.",
                "material"=>new MaterialResource($material)
            ],200);
        } else {
            return response()->json([
                "status"=>false,
                "message"=>"Matéril introuvable."
            ], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    // public function update(Material $material, MaterialRequest $request)
    // {
    //     $result = $material->update($request->validated());
    //      //Vérification de la création
    //      if($result) {
    //         //Vérifier que des images ont été joins
    //         $images = ['image_top', 'image_down', 'image_left', 'image_right'];
    //         //Enregistrement des images
    //         foreach ($images as $image) {
    //             if ($request->hasFile($image)) {
    //                 $fileName = "materiel_du_".$image.'_'. Carbon::now()->format('Y_m_d_H_i_s').".". $request->file($image)->extension();
    //                 $path = $request->file($image)->storeAs('materials', $fileName);
    //                 $material->$image = str_replace('public/', 'storage/', $path);
    //             }
    //         }
    //     }
    //     return response()->json([
    //         "status"=>true,
    //         "message"=>"Matériel mis à jour avec succès.",
    //         "material"=>new MaterialResource($material->fresh())
    //     ]);
    // }

    public function update(MaterialRequest $request,Material $material)
    {
    // Démarrer une transaction pour assurer l'intégrité des données
        DB::beginTransaction();

        try {
            // 1. Mise à jour des données de base
            $data = $request->only([
                "designation_name",
                "code_immobilisation",
                "acquiry_value",
                "acquiry_date",
                "material_model_id",
                "state",
                "localisation",
            ]);
            $material->update($data);

            // 2. Gestion des images
            // $images = ['image_top', 'image_down', 'image_left', 'image_right'];
            // $hasImagesUpdated = false;

            // foreach ($images as $image) {
            //     if ($request->hasFile($image)) {
            //         // Supprimer l'ancienne image si elle existe
            //         if ($material->$image) {
            //             Storage::delete(str_replace('storage/', 'public/', $material->$image));
            //         }

            //         // Enregistrer la nouvelle image
            //         $fileName = "material_{$image}_".$material->id.'_'.now()->format('Y_m_d_H_i_s').'.'.$request->file($image)->extension();
            //         $path = $request->file($image)->storeAs('materials', $fileName);

            //         // Mettre à jour le champ correspondant
            //         $material->$image = str_replace('public/', 'storage/', $path);
            //         $hasImagesUpdated = true;
            //     }
            // }

            // Sauvegarder les changements si des images ont été mises à jour
            // if ($hasImagesUpdated) {
            //     $material->save();
            // }

            // Valider la transaction
            DB::commit();

            return response()->json([
                "status" => true,
                "message" => "Matériel mis à jour avec succès.",
                "material" => new MaterialResource($material->fresh())
            ]);

        } catch (\Exception $e) {
            // Annuler la transaction en cas d'erreur
            DB::rollBack();

            Log::error("Material update failed: " . $e->getMessage());

            return response()->json([
                "status" => false,
                "message" => "Une erreur est survenue lors de la mise à jour.",
                "error" => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Material $material)
    {

        // Tableau des attributs d'image
        $imageAttributes = ['image_top', 'image_down', 'image_left', 'image_right'];

        // Parcourir les attributs d'image et supprimer les fichiers correspondants
        foreach ($imageAttributes as $attribute) {
            $imagePath = $material->$attribute;

            // Vérifier si le chemin d'image existe et supprimer le fichier
            if ($imagePath && Storage::exists($imagePath)) {
                Storage::delete($imagePath);
            }
        }

        Material::onlyTrashed()->forceDelete();
        $material->forceDelete();

        return response()->json([
            "status"=>true,
            "message"=>"Material retiré avec succès."
        ]);
    }

}
