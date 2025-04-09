<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AgencyResource extends JsonResource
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
            'email' => $this->email,
            'name' => $this->name ? ucwords($this->name) : null,
            'town_id' => $this->town_id ?? null,
            'town' => $this->town?->name,
            'affiliate_id'=>$this->affiliate_id ?? null,
            'affiliate' => $this->affiliate?->name,
        ];
    }
}
