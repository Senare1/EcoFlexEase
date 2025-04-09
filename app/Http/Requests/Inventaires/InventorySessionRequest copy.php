<?php

namespace App\Http\Requests\Inventaires;

use Illuminate\Foundation\Http\FormRequest;

class InventorySessionRequest extends FormRequest
{
    public function authorize()
    {
        return true; // Ajuster selon la logique métier
    }

    public function rules()
    {
        $rules = [
            'name' => 'required|string|unique:inventory_sessions,name',
            'start_date' => 'required|date|after_or_equal:today',
            'end_date' => 'nullable|date|after:start_date',
            'goals' => 'nullable|string',
            'is_closed' => 'boolean',
            'chief_id' => 'nullable|uuid|exists:users,id',
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                'name' => 'sometimes|string|unique:inventory_sessions,name,' . $this->route('inventory_session'),
                'start_date' => 'sometimes|date|after_or_equal:today',
                'end_date' => 'nullable|date|after:start_date',
                'goals' => 'nullable|string',
                'is_closed' => 'sometimes|boolean',
                'chief_id' => 'nullable|uuid|exists:users,id',
            ];
        }

        return $rules;
    }

    public function messages()
    {
        return [
            'name.required' => 'Le nom de la session est obligatoire.',
            'name.string' => 'Le nom de la session doit être une chaîne de caractères.',
            'name.unique' => 'Ce nom de session existe déjà.',

            'start_date.required' => 'La date de début est obligatoire.',
            'start_date.date' => 'La date de début doit être une date valide.',
            'start_date.after_or_equal' => 'La date de début ne peut pas être dans le passé.',

            'end_date.date' => 'La date de fin doit être une date valide.',
            'end_date.after' => 'La date de fin doit être postérieure à la date de début.',

            'goals.string' => 'Les objectifs de la session doivent être un texte.',

            'is_closed.boolean' => 'Le statut de clôture doit être vrai ou faux.',

            'chief_id.uuid' => 'L\'ID du chef doit être un UUID valide.',
            'chief_id.exists' => 'Le chef sélectionné est introuvable.',
        ];
    }
}
