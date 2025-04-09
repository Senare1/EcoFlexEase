<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class OfficeRequest extends FormRequest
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
        return [
            "number" => [
                "string",
                "required",
                Rule::unique('offices', 'number') // Règle d'unicité du numéro de bureau
                    ->ignore($this->route('office')), // Ignorer l'ID du bureau lors de la mise à jour
            ],
            "partition_id" => "required|exists:partitions,id",
            "address" => "nullable|string", // Validation de l'adresse (optionnelle)
        ];
    }

    /**
     * Get custom error messages.
     *
     * @return array
     */
    public function messages()
    {
        return [
            "number.string" => "Le numéro du bureau doit être une chaîne de caractères.",
            "number.required" => "Le numéro du bureau est requis.",
            "number.unique" => "Ce numéro de bureau existe déjà. Veuillez choisir un autre.",
            "partition_id.exists" => "Cette partition est introuvable.",
            "partition_id.required" => "La partition est requise.",
            "address.string" => "L'adresse doit être une chaîne de caractères.",
        ];
    }
}
