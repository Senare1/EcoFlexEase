<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MaterialModelResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'created_at' => $this->created_at?->toDateTimeString(),
            'updated_at' => $this->updated_at?->toDateTimeString(),
            "name"=>$this->name,
            "sub_category_id"=>$this->sub_category_id,
            "sub_category"=>$this->sub_category?->name,
            "description"=>$this->description
        ];
    }
}
