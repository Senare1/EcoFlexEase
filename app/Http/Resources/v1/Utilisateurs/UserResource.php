<?php

namespace App\Http\Resources\v1\Utilisateurs;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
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
            'fullName' => $this->fullName ? ucwords($this->fullName) : null,
            'registerNumber' => $this->registerNumber,
            'role_id'=>$this->role_id ?? null,
            'role' => $this->role?->name,
        ];
    }
}
