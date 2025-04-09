<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OccupationResource extends JsonResource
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
            'start_date' => $this->startDate,
            'end_date' => $this->endDate,
            'motive' => $this->motive,
            'office_id' => $this->office_id,
            'office_number' => $this->office?->number,
            'office_address' => $this->office?->address,
            'agent_id' => $this->user_id,
            'agent_name' => $this->agent?->fullName,
            'isActual' => $this->isActual
        ];
    }
}
