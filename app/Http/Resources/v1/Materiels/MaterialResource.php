<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MaterialResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $app_url = "http://127.0.0.1:8000/storage/";
        $occupant = "--";
        $occupantType = "--";

        //Trouver le dernier octroi du matériel
        $granting = $this->grantings()->where("is_actual",true)->first();
        if($granting) {
            [$occupantType] = $this->translateBeneficiaryType($granting->beneficiary_type);
            $occupantType = $occupantType;
            $occupant = $granting->beneficiary->name ?? $granting->beneficiary->number ?? $granting->beneficiary->fullName;
        }

        return [
            'id' => $this->id,
            'created_at' => $this->created_at?->toDateTimeString(),
            'updated_at' => $this->updated_at?->toDateTimeString(),
            "designation_name"=>$this->designation_name ?? null,
            'state'=>$this->state,
            'status'=>$this->status,
            "acquiry_date" => $this->acquiry_date ?? null,
            "acquiry_value" => $this->acquiry_value ?? null,
            "code_immobilisation" => $this->code_immobilisation ?? null,
            "materialModel"=>$this->materialModel->name ?? null,
            "material_model_id"=>$this->material_model_id,
            "localisation" => $this->localisation ?? null,
            "occupantType" => $occupantType,
            "occupant"=> $occupant,
            "image_top" => $this->image_top ? $app_url.$this->image_top : null,
            "image_down" => $this->image_down ? $app_url.$this->image_down : null,
            "image_left" => $this->image_left ? $app_url.$this->image_left : null,
            "image_right" => $this->image_right ? $app_url.$this->image_right : null,
        ];

    }

    public function translateBeneficiaryType($occupant_type)
    {
        $translations = [
            "App\Models\Materiels\Office" => ["Bureau"],
            "App\Models\Materiels\Agency" => ["Agence"],
            "App\Models\Materiels\Partition" => ["Département"],
            "App\Models\Utilisateurs\User" => ["Employé"],
        ];

        return $translations[$occupant_type] ?? ["--"];
    }
}
