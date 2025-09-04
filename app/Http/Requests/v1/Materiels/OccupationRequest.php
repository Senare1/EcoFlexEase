<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class OccupationRequest extends FormRequest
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
        // Règles communes
        $rules = [
            "startDate" => "required|date",
            "endDate" => "nullable|date|after_or_equal:startDate",
            "office_id" => "required|exists:offices,id",
            "user_id" => "required|exists:users,id",
            "motive" => "nullable|string",
        ];

        // Si méthode PUT/PATCH, la validation devient moins stricte sur certaines règles
        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules['startDate'] = "nullable|date"; // Pas nécessaire de rendre startDate obligatoire lors de la mise à jour
            $rules['endDate'] = "nullable|date|after_or_equal:startDate"; // L'endDate reste flexible
            $rules['office_id'] = "nullable|exists:offices,id"; // Bureau non requis si déjà renseigné
            $rules['user_id'] = "nullable|exists:users,id"; // Agent non requis si déjà renseigné
        }

        return $rules;
    }

    /**
     * Get custom error messages.
     *
     * @return array
     */
    public function messages()
    {
        return [
            "startDate.required" => "La date d'entrée est requise.",
            "startDate.date" => "La date d'entrée est invalide.",
            "endDate.date" => "La date de sortie est invalide.",
            "endDate.after_or_equal" => "La date de sortie doit être postérieure à la date de début d'occupation.",
            "office_id.required" => "Le bureau occupé est requis.",
            "office_id.exists" => "Ce bureau est introuvable.",
            "user_id.required" => "L'agent est requis.",
            "user_id.exists" => "L'agent est introuvable.",
            "motive.string" => "Le motif de l'occupation doit être une chaîne de caractères.",
            "motive.required" => "Le motif de l'occupation est requis.",
        ];
    }
}
