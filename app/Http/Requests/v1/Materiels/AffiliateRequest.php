<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AffiliateRequest extends FormRequest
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
        $affiliateId = $this->route('affiliate')?->id; // Récupération de l'ID si mise à jour

        return [
            "name" => [
                "bail", "required", "string",
                Rule::unique("affiliates", "name")->ignore($affiliateId),
            ],
            "email" => [
                "bail", "required", "string", "email",
                Rule::unique("affiliates", "email")->ignore($affiliateId),
            ],
            "country_id" => [
                "bail", "required", "exists:countries,id",
            ],
        ];
    }

    /**
     * Get custom validation messages.
     */
    public function messages(): array
    {
        return [
            "name.required" => "Le nom de la filiale est requis.",
            "name.string" => "Le nom de la filiale doit être une chaîne de caractères.",
            "name.unique" => "Ce nom existe déjà.",

            "email.required" => "L'email de la filiale est requis.",
            "email.string" => "L'email doit être une chaîne de caractères.",
            "email.email" => "L'email n'est pas valide.",
            "email.unique" => "Cet email existe déjà.",

            "country_id.required" => "Le pays est requis.",
            "country_id.exists" => "Le pays sélectionné est introuvable.",
        ];
    }
}
