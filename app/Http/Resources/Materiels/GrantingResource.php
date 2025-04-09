<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Resources\Json\JsonResource;

class GrantingResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray($request)
    {
        // Récupérer la traduction et le route du bénéficiaire
        [$beneficiaryRoute, $beneficiaryType] = $this->translateBeneficiaryType();

        return [
            'id' => $this->id,
            'granting_date' => $this->granting_date,
            'expire_date' => $this->expire_date,
            "beneficiaryType" => $beneficiaryType,
            "beneficiary_route" => $beneficiaryRoute,
            'beneficiary_type' => $this->beneficiary_type,

            'beneficiary' => $this->beneficiary
                ? ($this->beneficiary->name ?? $this->beneficiary->number ?? $this->beneficiary->fullName ?? null)
                : null,

            'granting_motive' => $this->grantingMotive?->name,
            'material' => $this->material?->designation_name,
            'material_id' => $this->material?->id,
            'granting_motive_id' => $this->grantingMotive?->id,
            'is_actual' => $this->is_actual
        ];
    }


    /**
     * Traduit le type de bénéficiaire en fonction de la classe.
     *
     * @return string
     */

    public function translateBeneficiaryType()
    {
        $translations = [
            "App\Models\Materiels\Office" => ["offices", "Bureau"],
            "App\Models\Materiels\Agency" => ["agencies", "Agence"],
            "App\Models\Materiels\Partition" => ["partitions", "Partition"],
            "App\Models\Utilisateurs\User" => ["users", "Employé"],
        ];

        return $translations[$this->beneficiary_type] ?? ["unknown", "Type inconnu"];
    }

}
