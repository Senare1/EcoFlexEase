<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AffiliateResource extends JsonResource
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
            'name' => $this->name ? ucwords($this->name) : null,
            'country_id'=>$this->country_id ?? null,
            'country' => $this->country?->name,
            'email'=>$this->email,
        ];
    }
}
