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
            "granting_date" => $request->granting_date ?? Carbon::now(),
            "expire_date" => $request->expire_date,
            "granting_motive_id" => $request->granting_motive_id,
            "is_actual" => true,
        ]);

        if($granting) {
            // Définition du nom de désignation du matériel
            $beneficiaryName = $granting->beneficiary->fullName ??
            $granting->beneficiary->name ??
            $granting->beneficiary->number ??
            "Non octroyé";

            $material->designation_name = $material->designation_name
                ? "{$material->designation_name}_{$material->materialModel->name}_{$beneficiaryName}"
                : "{$material->materialModel->name}_{$beneficiaryName}";

            // Mise à jour de la localisation
            $location_name = $this->parents_name($request->beneficiary_type, $request->beneficiary_id);
            $material->localisation = $this->updateMaterialLocalisation($request->beneficiary_type, ...$location_name);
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

    private function updateMaterialLocalisation($occupant_type, ...$location_name): string
    {
        return match ($occupant_type) {
            "agencies" => "Agence_{$location_name["agency_name"]}_Ville_{$location_name["town_name"]}",
            "partitions" => "Agence_{$location_name["agency_name"]}_Ville_{$location_name["town_name"]}_Partition_{$location_name["partition_name"]}",
            "offices" => "Agence_{$location_name["agency_name"]}_Ville_{$location_name["town_name"]}_Partition_{$location_name["partition_name"]}_Bureau_{$location_name["office_name"]}_Adresse_{$location_name["office_address"]}",
            "users" => "Agence_{$location_name["agency_name"]}_Ville_{$location_name["town_name"]}_Partition_{$location_name["partition_name"]}_Bureau_{$location_name["office_name"]}_Adresse_{$location_name["office_address"]}_Employé_{$location_name["employee_name"]}",
            default => "Localisation inconnue"
        };
    }

    private function parents_name($occupant_type, $occupant_id): array
    {
        if ($occupant_type === "agencies") {
            $agency = Agency::find($occupant_id);
            return [
                "agency_name" => $agency?->name ?? "Inconnu",
                "town_name" => $agency?->town?->name ?? "Inconnu"
            ];
        } elseif ($occupant_type === "partitions") {
            $partition = Partition::find($occupant_id);
            return [
                "agency_name" => $partition?->agency?->name ?? "Inconnu",
                "town_name" => $partition?->agency?->town?->name ?? "Inconnu",
                "partition_name" => $partition?->name ?? "Inconnu"
            ];
        } elseif ($occupant_type === "offices") {
            $office = Office::find($occupant_id);
            return [
                "agency_name" => $office?->partition?->agency?->name ?? "Inconnu",
                "town_name" => $office?->partition?->agency?->town?->name ?? "Inconnu",
                "partition_name" => $office?->partition?->name ?? "Inconnu",
                "office_name" => $office?->name ?? "Inconnu",
                "office_address" => $office?->address ?? "Inconnu"
            ];
        } elseif ($occupant_type === "users") {
            $employee = User::find($occupant_id);
            $occupation = $employee?->occupation?->where("isActual", true)->first();

            $office = $occupation?->office;
            return [
                "agency_name" => $office?->partition?->agency?->name ?? "Inconnu",
                "town_name" => $office?->partition?->agency?->town?->name ?? "Inconnu",
                "partition_name" => $office?->partition?->name ?? "Inconnu",
                "office_name" => $office?->name ?? "Inconnu",
                "office_address" => $office?->address ?? "Inconnu",
                "employee_name" => $employee?->fullName ?? "Inconnu"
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
    public function update(GrantingRequest $request, Granting $granting)
    {
        $granting->update($request->validated());

        return response()->json([
            "status" => true,
            "message" => "Attribution mise à jour avec succès.",
            "granting" => new GrantingResource($granting),
        ]);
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
