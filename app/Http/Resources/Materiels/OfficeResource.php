<?php

namespace App\Http\Resources\Materiels;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OfficeResource extends JsonResource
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
            "number"=>$this->number,
            "address"=>$this->address,
            "partition_id"=>$this->partition_id,
            "partition"=>$this->partition->name,
        ];
    }
}
