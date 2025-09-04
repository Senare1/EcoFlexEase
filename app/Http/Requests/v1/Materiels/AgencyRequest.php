<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AgencyRequest extends FormRequest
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
        $agencyId = $this->route('agency')?->id; // Récupération de l'ID en cas de mise à jour

        return [
            "name" => [
                "bail", "required", "string",
                Rule::unique("agencies", "name")->ignore($agencyId),
            ],
            "email" => [
                "bail", "required", "email",
                Rule::unique("agencies", "email")->ignore($agencyId),
            ],
            "town_id" => ["bail", "required", "exists:towns,id"],
            "affiliate_id" => ["bail", "required", "exists:affiliates,id"],
        ];
    }

    /**
     * Get custom validation messages.
     */
    public function messages(): array
    {
        return [
            "name.required" => "Le nom de l'agence est requis.",
            "name.string" => "Le nom de l'agence doit être une chaîne de caractères.",
            "name.unique" => "Ce nom existe déjà.",

            "email.required" => "L'email de l'agence est requis.",
            "email.email" => "L'email n'est pas valide.",
            "email.unique" => "Cet email existe déjà.",

            "town_id.required" => "La ville est requise.",
            "town_id.exists" => "La ville sélectionnée est introuvable.",

            "affiliate_id.required" => "La filiale est requise.",
            "affiliate_id.exists" => "La filiale sélectionnée est introuvable.",
        ];
    }
}
