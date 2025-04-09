<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class GrantingRequest extends FormRequest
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
            'granting_date' => 'nullable|date',
            'expire_date' => 'nullable|date|after_or_equal:granting_date',
            'beneficiary_id' => 'required|uuid|exists:' . $this->beneficiary_table() . ',id', // UUID obligatoire
            'beneficiary_type' => 'required|in:offices,agencies,partitions,users',
            'granting_motive_id' => 'nullable|exists:granting_motives,id',
            'material_id' => 'required|exists:materials,id',
            'is_actual' => 'boolean',
            'attributes' => 'nullable|json',
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                'granting_date' => 'sometimes|date',
                'expire_date' => 'nullable|date|after_or_equal:granting_date',
                'beneficiary_id' => 'nullable|uuid|exists:' . $this->beneficiary_table() . ',id',
                'beneficiary_type' => 'nullable|string|in:offices,agencies,partitions,users',
                'granting_motive_id' => 'nullable|exists:granting_motives,id',
                'material_id' => 'sometimes|exists:materials,id',
                'is_actual' => 'sometimes|boolean',
                'attributes' => 'nullable|json',
            ];
        }

        return $rules;
    }

    /**
     * Get table name based on type.
     *
     * @return string
     */
    private function beneficiary_table()
    {
        return match ($this->input('beneficiary_type')) {
            'offices' => 'offices',
            'agencies' => 'agencies',
            'partitions' => 'partitions',
            'users' => 'users',
            default => 'users',
        };
    }

    public function messages(): array
    {
        return [
            'granting_date.date' => 'La date d\'attribution doit être une date valide.',
            'expire_date.date' => 'La date d\'expiration doit être une date valide.',
            'expire_date.after_or_equal' => 'La date de fin doit être après ou égale à la date d\'octroi.',

            'beneficiary_id.required' => 'L\'identifiant du bénéficiaire est obligatoire.',
            'beneficiary_id.uuid' => 'L\'identifiant du bénéficiaire doit être un UUID valide.',
            'beneficiary_id.exists' => 'Le bénéficiaire sélectionné est invalide.',

            'beneficiary_type.required' => 'Le type de bénéficiaire est requis.',
            'beneficiary_type.in' => 'Le type de bénéficiaire est invalide.',

            'granting_motive_id.exists' => 'Le motif sélectionné est invalide.',
            'material_id.required' => 'Le matériel est obligatoire.',
            'material_id.exists' => 'Le matériel sélectionné est invalide.',

            'is_actual.boolean' => 'Le champ "est actuel" doit être vrai ou faux.',
            'attributes.json' => 'Les attributs doivent être un JSON valide.',
        ];
    }
}
