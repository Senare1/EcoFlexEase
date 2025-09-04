<?php

namespace App\Http\Resources\Inventaires;

use App\Models\Materiels\Agency;
use App\Models\Materiels\Office;
use App\Models\Materiels\Partition;
use App\Models\Utilisateurs\User;
use Illuminate\Http\Resources\Json\JsonResource;

class InventoryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray($request)
    {
        // Récupérer la traduction et le route du bénéficiaire
        [$occupantRoute, $occupantType] = $this->translateoccupantType();
        $app_url = "http://127.0.0.1:8000/storage/";

        return [
            'id' => $this->id,
            'inventory_date' => $this->inventory_date,
            'material_status' => $this->material_status,
            'material_state' => $this->material_state,
            'observation' => $this->observation ?? null,
            'material_label' => $this->material_label ?? null,
            'material_model' => $this->material_model ?? null,
            'material_localisation' => $this->material_localisation ?? null,
            'material_acquiry_date' => $this->material_acquiry_date ?? null,
            'material_acquiry_value' => $this->material_acquiry_value ?? null,
            'code_immobilisation' => $this->code_immobilisation ?? null,
            'material_description' => $this->material_description ?? null,
            "occupantType" => $occupantType,
            "occupant_route" => $occupantRoute,
            'occupant_type' => $this->occupant_type,
            'occupant' => $this->occupant? ($this->occupant->name ?? $this->occupant->number ?? $this->occupant->fullName ?? "--"): "--",
            'material_designation_name' => $this->material_designation_name ?? null,
            'material_id' => $this->material_id,
            'inventory_session_id' => $this->inventory_session_id,
            'inventory_session_name' => $this->inventorySession->name,
            'start_date_session' => $this->inventorySession->start_date,
            'end_date_session' => $this->inventorySession->end_date ?? null,
            'inventor_id' =>$this->inventor_id,
            'inventor' => $this->inventor?->fullName,
            "image_top" => $this->material_image_top ? $app_url.$this->material_image_top : null,
            "image_down" => $this->material_image_down ? $app_url.$this->material_image_down : null,
            "image_left" => $this->material_image_left ? $app_url.$this->material_image_left : null,
            "image_right" => $this->material_image_right ? $app_url.$this->material_image_right : null,
        ];
    }


    /**
     * Traduit le type de bénéficiaire en fonction de la classe.
     *
     * @return string
     */

    public function translateoccupantType()
    {
        $translations = [
            Office::class => ["offices", "Bureau"],
            Agency::class => ["agencies", "Agence"],
            Partition::class => ["partitions", "Partition"],
            User::class => ["users", "Employé"],
        ];

        return $translations[$this->occupant_type] ?? ["unknown", "--"];
    }
}
