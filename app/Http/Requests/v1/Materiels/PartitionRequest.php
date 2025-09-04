<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PartitionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $partitionId = $this->route("partition")?->id;

        $rules = [
            "name" => "bail|string|required|unique:partitions,name",
            "description" => "bail|string|nullable",
            "department_id" => "bail|required|exists:departments,id",
            "agency_id" => "bail|required|exists:agencies,id",
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                "name" => "bail|string|sometimes",
                Rule::unique("partitions,name")->ignore($partitionId) ,
                "description" => "bail|string|nullable|sometimes",
                "department_id" => "bail|sometimes|exists:departments,id",
                "agency_id" => "bail|sometimes|exists:agencies,id",
            ];
        }

        return $rules;
    }

    public function messages()
    {
        return [
            "name.string" => "Le nom de la partition doit être une chaîne de caractères.",
            "name.required" => "Le nom de la partition est requis.",
            "name.unique" => "Ce nom de partition existe déjà.",
            "description.string" => "La description de la partition doit être une chaîne de caractères.",
            "department_id.required" => "Le département est requis.",
            "department_id.exists" => "Le département sélectionné est introuvable.",
            "agency_id.required" => "L'agence est requise.",
            "agency_id.exists" => "L'agence sélectionnée est introuvable.",
        ];
    }
}
