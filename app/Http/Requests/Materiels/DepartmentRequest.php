<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DepartmentRequest extends FormRequest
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
        $departmentId = $this->route('department')?->id; // Récupération de l'ID en cas de mise à jour

        return [
            "name" => [
                "bail", "required", "string",
                Rule::unique("departments", "name")->ignore($departmentId),
            ],
            "phone" => [
                "bail", "required", "string",
                Rule::unique("departments", "phone")->ignore($departmentId),
            ],
        ];
    }

    /**
     * Get custom validation messages.
     */
    public function messages(): array
    {
        return [
            "name.required" => "Le nom du département est requis.",
            "name.string" => "Le nom du département doit être une chaîne de caractères.",
            "name.unique" => "Ce département existe déjà.",

            "phone.required" => "Le numéro de téléphone du département est requis.",
            "phone.string" => "Le numéro de téléphone doit être une chaîne de caractères.",
            "phone.unique" => "Ce numéro existe déjà.",
        ];
    }
}
