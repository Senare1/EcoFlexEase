<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TownRequest extends FormRequest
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
        $townId = $this->route('town')?->id;

        return [
            "name" => [
                "bail", "required", "string",
                Rule::unique("towns", "name")->ignore($townId),
            ],
            "postCode" => ["nullable", "string"],
            "country_id" => ["bail", "required", "exists:countries,id"],
        ];
    }

    /**
     * Get custom validation messages.
     */
    public function messages(): array
    {
        return [
            "name.required" => "Le nom de la ville est requis.",
            "name.string" => "Le nom de la ville doit être une chaîne de caractères.",
            "name.unique" => "Ce nom existe déjà.",

            "postCode.string" => "Le code postal doit être une chaîne de caractères.",

            "country_id.required" => "Le pays est requis.",
            "country_id.exists" => "Le pays sélectionné est introuvable.",
        ];
    }
}
