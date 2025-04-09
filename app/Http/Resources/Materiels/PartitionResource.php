<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PartitionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'=>$this->id,
            'created_at'=>$this->created_at->toDateTimeString(),
            'updated_at'=>$this->updated_at->toDateTimeString(),
            "name"=>$this->name,
            "department_id"=>$this->department?->id,
            "department"=>$this->department?->name,
            "agency_id"=>$this->agency?->id,
            "agency"=>$this->agency?->name,
            "description"=>$this->description ?? null,
        ];
    }
}
