<?php

namespace App\Http\Requests\Inventaires;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class InventorySessionRequest extends FormRequest
{
    public function authorize()
    {
        return true; // Ajuster selon la logique métier
    }

    public function rules()
    {
        $sessionId = $this->input('inventory_session_id') ?? $this->route('inventory_session');
        $rules = [
            "name" => [
                "sometimes",
                "string",
                Rule::unique('inventory_sessions')->ignore($sessionId)
            ],
            'start_date' => 'sometimes|date',
            'end_date' => 'nullable|date|after:start_date',
            'goals' => 'nullable|string',
            'is_closed' => 'boolean',
            'chief_id' => 'nullable|uuid|exists:users,id',
        ];

        return $rules;
    }

    public function messages()
    {
        return [
            'name.string' => 'Le nom de la session doit être une chaîne de caractères.',

            'start_date.date' => 'La date de début doit être une date valide.',

            'end_date.date' => 'La date de fin doit être une date valide.',
            'end_date.after' => 'La date de fin doit être postérieure à la date de début.',

            'goals.string' => 'Les objectifs de la session doivent être un texte.',

            'is_closed.boolean' => 'Le statut de clôture doit être vrai ou faux.',

            'chief_id.uuid' => 'L\'ID du chef doit être un UUID valide.',
            'chief_id.exists' => 'Le chef sélectionné est introuvable.',
        ];
    }
    public function prepareForValidation()
    {
        // Pour la mise à jour, on merge inventory_session_id si présent dans la route
        if ($this->route('inventory_session')) {
            $this->merge([
                'inventory_session_id' => $this->route('inventory_session')->id
            ]);
        }
    }
}
