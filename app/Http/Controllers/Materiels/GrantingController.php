<?php

namespace App\Http\Controllers\Materiels;

use App\Http\Controllers\Controller;
use App\Http\Requests\Materiels\GrantingRequest;
use App\Http\Resources\Materiels\GrantingResource;
use App\Http\Resources\Materiels\MaterialResource;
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

class GrantingController extends Controller
{
    /**
     * Liste des attributions
     */
    public function index()
    {
        return response()->json([
            "status" => true,
            "message" => "Liste des attributions récupérée avec succès.",
            "grantings" => GrantingResource::collection(Granting::with(["beneficiary", "grantingMotive", "material"])->get()),
        ]);
    }

    /**
     * Création d'une nouvelle attribution
     */
    public function store(GrantingRequest $request)
    {
        //Recupérer le matériel
        $material = Material::findOrFail($request->material_id);

        //Recupérer le nom de base
        $baseName = $this->baseName($request->beneficiary_type);
        if (!$baseName) {
            return response()->json([
                "status" => false,
                "message" => "Type de bénéficiaire invalide."
            ], 400);
        }

        // Expirer le dernier octroi actif du matériel si nécessaire
        $this->expireLastGranting($material);

        // Créer un nouvel octroi
        $granting = Granting::create([
            "beneficiary_id" => $request->beneficiary_id,
            "beneficiary_type" => $baseName,
            "material_id" => $request->material_id,
            "granting_date" => $request->granting_date ?? Carbon::now(),
            "expire_date" => $request->expire_date,
            "state" => $request->state,
            "granting_motive_id" => $request->granting_motive_id,
            "is_actual" => true,
        ]);

        if($granting) {
            /**
             * Gérer les images du matériel lors de l'octroi
            */
            //Vérifier que des images ont été joins
            $images = ['image_top', 'image_down', 'image_left', 'image_right'];
            //Enregistrement des images
            foreach ($images as $image) {
                if ($request->hasFile($image)) {
                    $fileName = "octroi_du_".$image.'_'. Carbon::now()->format('Y_m_d_H_i_s').".". $request->file($image)->extension();
                    $path = $request->file($image)->storeAs('grantings', $fileName);
                    $granting->$image = str_replace('public/', 'storage/', $path);
                }
            }

            //Mettre à jour l'octroi
            $granting->save();

            // Mise à jour de la localisation
            $location_name = $this->parents_name($request->beneficiary_type, $request->beneficiary_id);
            $material->localisation = $this->updateMaterialLocalisation($request->beneficiary_type, $location_name);
            $material->save();
        }

        return response()->json([
            "status" => true,
            "message" => "Attribution ajoutée avec succès.",
            "granting" => new GrantingResource($granting),
        ]);
    }

    /**
     * Ré-attribution d'un matériel
     */
    public function reGranting(GrantingRequest $request)
    {
        $material = Material::findOrFail($request->material_id);

        $baseName = $this->baseName($request->beneficiary_type);
        if (!$baseName) {
            return response()->json([
                "status" => false,
                "message" => "Type de bénéficiaire invalide."
            ], 400);
        }

        // Expirer le dernier octroi actif si nécessaire
        $this->expireLastGranting($material);

        // Créer un nouvel octroi
        $granting = Granting::create([
            "beneficiary_id" => $request->beneficiary_id,
            "beneficiary_type" => $baseName,
            "material_id" => $request->material_id,
            "granting_date" => $request->grantingDate ?? Carbon::now(),
            "expire_date" => $request->expireDate,
            "granting_motive_id" => $request->granting_motive_id,
            "is_actual" => true,
        ]);

        // Si l'octroi a été créé avec succès, mettre à jour la localisation et le nom de désignation du matériel
        if ($granting) {
            // Définir le nom de désignation du matériel
            $beneficiaryName = $granting->beneficiary->fullName ??
                $granting->beneficiary->name ??
                $granting->beneficiary->number ??
                "Non octroyé";

            $material->designation_name = $material->designation_name
                ? "{$material->materialModel->name}_{$beneficiaryName}"
                : "{$material->materialModel->name}_{$beneficiaryName}";

            //Mettre à jour l'octroi
            $granting->save();

            // Mise à jour de la localisation
            $location_name = $this->parents_name($request->beneficiary_type, $request->beneficiary_id);
            $material->localisation = $this->updateMaterialLocalisation($request->beneficiary_type, ...$location_name);

            // Sauvegarder les modifications
            $material->save();
        }

        return response()->json([
            "status" => true,
            "message" => "Ré-attribution effectuée avec succès.",
            "granting" => new GrantingResource($granting),
        ]);
    }

    /**
     * Expire l'ancien octroi s'il est encore actif
     */
    private function expireLastGranting(Material $material)
    {
        $latestGranting = $material->currentGranting()->first();

        if ($latestGranting && (!$latestGranting->expire_date || $latestGranting->expire_date >= Carbon::now())) {
            $latestGranting->update([
                "expire_date" => Carbon::now(),
                "is_actual" => false,
            ]);
        }
    }

    /**
     * Retourne le namespace du type de bénéficiaire
     */
    private function baseName($beneficiaryType)
    {
        $mapping = [
            "offices" => Office::class,
            "agencies" => Agency::class,
            "partitions" => Partition::class,
            "users" => User::class,
        ];

        return $mapping[$beneficiaryType] ?? null;
    }

    private function updateMaterialLocalisation($beneficiary_type, $location_name): string
    {
        $agency_name = $location_name["agency_name"] ?? "";
        $town_name = $location_name["town_name"] ?? "";
        $partition_name = $location_name["partition_name"] ?? "";
        $office_name = $location_name["office_name"] ?? "";
        $office_address = $location_name["office_address"] ?? "";
        $employee_name = $location_name["employee_name"] ?? "";

        return match ($beneficiary_type) {
            "agencies" => "Agence_{$agency_name}_Ville_{$town_name}",
            "partitions" => "Agence_{$agency_name}_Ville_{$town_name}_Partition_{$partition_name}",
            "offices" => "Agence_{$agency_name}_Ville_{$town_name}_Partition_{$partition_name}_Bureau_{$office_name}_Adresse_{$office_address}",
            "users" => "Agence_{$agency_name}_Ville_{$town_name}_Partition_{$partition_name}_Bureau_{$office_name}_Adresse_{$office_address}_Employé_{$employee_name}",
            default => "Localisation inconnue"
        };
    }

    /**
     * Cette fonction permet de definir un nom de localisation qui est
     * une chaîne de caractère qui sert de reference pour retrouver
     * l'actuel emplacement du matériel
     * @param string $beneficiary_type Type ou nature du bénéficiaire
     * @param string $beneficiary_id L'idendifiant du bénéficiaire
     *
     * @return array Retourne un tableau contenu les nom combinables
     */
    private function parents_name($beneficiary_type, $beneficiary_id): array
    {
        if ($beneficiary_type === "agencies") {
            $agency = Agency::find($beneficiary_id);
            return [
                "agency_name" => $agency?->name ?? null,
                "town_name" => $agency?->town?->name ?? null
            ];
        } elseif ($beneficiary_type === "partitions") {
            $partition = Partition::find($beneficiary_id);
            return [
                "agency_name" => $partition?->agency?->name ?? null,
                "town_name" => $partition?->agency?->town?->name ?? null,
                "partition_name" => $partition?->name ?? null
            ];
        } elseif ($beneficiary_type === "offices") {
            $office = Office::find($beneficiary_id);
            return [
                "agency_name" => $office?->partition?->agency?->name ?? null,
                "town_name" => $office?->partition?->agency?->town?->name ?? null,
                "partition_name" => $office?->partition?->name ?? null,
                "office_name" => $office?->number ?? null,
                "office_address" => $office?->address ?? null
            ];
        } elseif ($beneficiary_type === "users") {
            $employee = User::find($beneficiary_id);
            $occupation = $employee?->occupations?->where("isActual", true)->first();
            $office = $occupation?->office;
            return [
                "agency_name" => $office?->partition?->agency?->name ?? null,
                "town_name" => $office?->partition?->agency?->town?->name ?? null,
                "partition_name" => $office?->partition?->name ?? null,
                "office_name" => $office?->name ?? null,
                "office_address" => $office?->address ?? null,
                "employee_name" => $employee?->fullName ?? null
            ];
        }

        return [];
    }

    /**
     * Affichage d'une attribution spécifique
     */
    public function show(Granting $granting)
    {
        return response()->json([
            "status" => true,
            "message" => "Attribution trouvée.",
            "granting" => new GrantingResource($granting->load(["beneficiary", "grantingMotive", "material"])),
        ]);
    }

    /**
     * Mise à jour d'une attribution
     */
    // public function update(GrantingRequest $request, Granting $granting)
    // {
    //     //Initialiser une transaction
    //     DB::transaction();

    //     try {
    //         //1.Mise à jour des champs de bases de l'octroi
    //         $granting->update($request->validated());

    //         // 2. Gestion des images
    //         $images = ['image_top', 'image_down', 'image_left', 'image_right'];
    //         $hasImagesUpdated = false;

    //         foreach ($images as $image) {
    //             if ($request->hasFile($image)) {
    //                 // Validation du fichier
    //                 $request->validate([
    //                     $image => 'image|mimes:jpeg,png,jpg,gif|max:2048'
    //                 ]);

    //                 // Supprimer l'ancienne image si elle existe
    //                 if ($granting->$image && Storage::exists(str_replace('storage/', 'public/', $granting->$image))) {
    //                     Storage::delete(str_replace('storage/', 'public/', $granting->$image));
    //                 }

    //                 // Enregistrer la nouvelle image avec un nom unique
    //                 $fileName = "octroi_du_{$image}_".$granting->id.'_'.now()->format('Y_m_d_H_i_s').'.'.$request->file($image)->extension();
    //                 $path = $request->file($image)->storeAs('grantings', $fileName);

    //                 // Mettre à jour le champ correspondant
    //                 $granting->$image = str_replace('public/', 'storage/', $path);
    //                 $hasImagesUpdated = true;
    //             }
    //         }

    //         if ($hasImagesUpdated) {
    //             $granting->save();
    //         }

    //         //Valider la transaction
    //         DB::commit();

    //         return response()->json([
    //             "status" => true,
    //             "message" => "Attribution mise à jour avec succès.",
    //             "granting" => new GrantingResource($granting->fresh()),
    //         ]);

    //     } catch (\Exception $e) {
    //         //Annuler la transaction en cas d'erreur
    //         DB::rollBack();

    //         //Enregistrer l'erreur dans le log
    //         Log::error("Granting update failed - Granting ID: {$granting->id} - Error: " . $e->getMessage());

    //         return response()->json([
    //             "status" => false,
    //             "message" => "Une erreur est survenue lors de la mise à jour du matériel.",
    //             "error" => config('app.debug') ? $e->getMessage() : null
    //         ], 500);
    //     }
    // }

    public function update(GrantingRequest $request, Granting $granting)
    {
        try {
            return DB::transaction(function () use ($request, $granting) {
                // 1. Mise à jour des champs de base
                $granting->update($request->validated());

                // 2. Gestion des images
                $images = ['image_top', 'image_down', 'image_left', 'image_right'];
                $hasImagesUpdated = false;

                foreach ($images as $image) {
                    if ($request->hasFile($image)) {
                        // Validation du fichier
                        $request->validate([
                            $image => 'image|mimes:jpeg,png,jpg,gif|max:2048'
                        ]);

                        // Suppression de l'ancienne image si elle existe
                        $oldPath = str_replace('storage/', 'public/', $granting->$image);
                        if ($granting->$image && Storage::exists($oldPath)) {
                            Storage::delete($oldPath);
                        }

                        // Enregistrement de la nouvelle image
                        $fileName = "octroi_du_{$image}_" . $granting->id . '_' . now()->format('Y_m_d_H_i_s') . '.' . $request->file($image)->extension();
                        $path = $request->file($image)->storeAs('grantings', $fileName);

                        // Mise à jour du champ image
                        $granting->$image = str_replace('public/', 'storage/', $path);
                        $hasImagesUpdated = true;
                    }
                }

                if ($hasImagesUpdated) {
                    $granting->save();
                }

                return response()->json([
                    "status" => true,
                    "message" => "Attribution mise à jour avec succès.",
                    "granting" => new GrantingResource($granting->fresh()),
                ]);
            });
        } catch (\Exception $e) {
            Log::error("Granting update failed - Granting ID: {$granting->id} - Error: " . $e->getMessage());

            return response()->json([
                "status" => false,
                "message" => "Une erreur est survenue lors de la mise à jour du matériel.",
                "error" => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }


    /**
     * Suppression d'une attribution
     */
    public function destroy(Granting $granting)
    {
        Granting::onlyTrashed()->forceDelete();
        $granting->forceDelete();

        return response()->json([
            "status" => true,
            "message" => "Attribution supprimée avec succès."
        ]);
    }

    /**
     * Récupère les informations de l'attribution
     */
    public function getGrantInfo()
    {
        // Compter le nombre total de matériels
        $total_material = Material::count();

        // Compter le nombre total d'octrois
        $total_granting = Granting::count();

        // Compter le nombre d'octrois expirés
        $total_regranting = Granting::whereNotNull('expireDate')
            ->whereDate('expireDate', '<=', Carbon::now())
            ->count();

        // Compter le nombre de matériels déclassés
        $total_downgrade = Material::where('status', 'Abscent')
            ->orWhere('state', 'Perdu')
            ->count();

        // Récupérer les nouveaux matériels
        $new_materials = Material::take(3)->get();

        // Récupérer les nouvelles attributions
        $new_grantings = Granting::take(3)->get();

        return response()->json([
            "status" => true,
            "message" => "Succès",
            "total" => [
                "material" => $total_material,
                "granting" => $total_granting,
                "regranting" => $total_regranting,
                "downgrade" => $total_downgrade,
                "new_grantings" => GrantingResource::collection($new_grantings),
                "new_materials" => MaterialResource::collection($new_materials),
            ]
        ]);
    }
}
