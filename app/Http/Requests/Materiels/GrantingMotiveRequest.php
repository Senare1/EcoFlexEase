<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class GrantingMotiveRequest extends FormRequest
{
    /**
     * Détermine si l'utilisateur est autorisé à faire cette demande.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Récupère les règles de validation qui s'appliquent à la demande.
     */
    public function rules(): array
    {
        $rules = [
            'name' => 'required|unique:granting_motives,name',
            'description' => 'nullable|string',
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            // Pour la mise à jour, les champs peuvent être optionnels
            $rules = [
                'name' => 'sometimes',
                'description' => 'nullable|string',
            ];
        }

        return $rules;
    }

    /**
     * Messages de validation personnalisés.
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Le nom du motif est obligatoire.',
            'name.unique' => 'Ce motif existe déjà.',
            'description.string' => 'La description doit être une chaîne de caractères.',
        ];
    }
}
