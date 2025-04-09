<?php

namespace App\Http\Requests\Inventaires;

use Illuminate\Foundation\Http\FormRequest;

class InventoryRequest extends FormRequest
{
    public function authorize()
    {
        return true; // Ajuster selon la logique métier
    }

    public function rules()
    {
        $rules = [
            'inventory_date' => 'required|date',
            'material_id' => 'required|uuid|exists:materials,id',
            'material_status' => 'required|string',
            'material_state' => 'required|string',
            'inventory_session_id' => 'required|uuid|exists:inventory_sessions,id',
            'inventor_id' => 'nullable|uuid|exists:users,id',
            'occupant_id' => 'nullable|uuid',
            'occupant_type' => 'nullable|string',
            'material_model' => 'nullable|string',
            'material_label' => 'nullable|string',
            'observation' => 'nullable|string',
            'material_acquiry_date' => 'nullable|date',
            'material_acquiry_value' => 'nullable|numeric|min:0',
            'code_immobilisation' => 'nullable|string',
            'material_localisation' => 'nullable|string',
            'material_description' => 'nullable|string',
            'url_material_photo' => 'nullable|url',
            'material_designation_name' => 'nullable|string',
            "material_image_top" => "required|image|mimes:pdf,jpg,png|max:2048",
            "material_image_down" => "required|image|mimes:pdf,jpg,png|max:2048",
            "material_image_left" => "required|image|mimes:pdf,jpg,png|max:2048",
            "material_image_right" => "required|image|mimes:pdf,jpg,png|max:2048",
            'is_actual' => 'boolean',
            'attributes' => 'nullable|json',
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                'inventory_date' => 'sometimes|date',
                'material_id' => 'sometimes|uuid|exists:materials,id',
                'material_status' => 'sometimes|string',
                'material_state' => 'sometimes|string',
                'inventory_session_id' => 'sometimes|uuid|exists:inventory_sessions,id',
                'inventor_id' => 'sometimes|uuid|exists:users,id',
                'occupant_id' => 'nullable|uuid',
                'occupant_type' => 'nullable|string',
                'material_model' => 'nullable|string',
                'material_label' => 'nullable|string',
                'observation' => 'nullable|string',
                'material_acquiry_date' => 'nullable|date',
                'material_acquiry_value' => 'nullable|numeric|min:0',
                'code_immobilisation' => 'nullable|string',
                'material_localisation' => 'nullable|string',
                'material_description' => 'nullable|string',
                'url_material_photo' => 'nullable|url',
                'material_designation_name' => 'nullable|string',
                'is_actual' => 'boolean',
                'attributes' => 'nullable|json',
            ];
        }

        return $rules;
    }

    /**
     * Détermine la table de l'occupant selon son type.
     */
    private function occupant_table()
    {
        return match ($this->input('occupant_type')) {
            'offices' => 'offices',
            'agencies' => 'agencies',
            'partitions' => 'partitions',
            'users' => 'users',
            default => 'users',
        };
    }

    public function messages()
    {
        return [
            'inventory_date.required' => 'La date d\'inventaire est obligatoire.',
            'inventory_date.date' => 'La date d\'inventaire doit être une date valide.',
            // 'inventory_date.after_or_equal' => 'La date d\'inventaire ne doit pas être dans le passé.',

            'material_id.required' => 'Le matériel est obligatoire.',
            'material_id.uuid' => 'L\'ID du matériel doit être un UUID valide.',
            'material_id.exists' => 'Le matériel sélectionné est invalide.',

            'material_status.required' => 'Le statut du matériel est obligatoire.',
            'material_status.string' => 'Le statut du matériel doit être une chaîne de caractères.',

            'material_state.required' => 'L\'état du matériel est obligatoire.',
            'material_state.string' => 'L\'état du matériel doit être une chaîne de caractères.',

            'inventory_session_id.required' => 'La session d\'inventaire est obligatoire.',
            'inventory_session_id.uuid' => 'L\'ID de la session doit être un UUID valide.',
            'inventory_session_id.exists' => 'La session d\'inventaire sélectionnée est invalide.',

            'inventor_id.uuid' => 'L\'ID de l\'invent doit être un UUID valide.',
            'inventor_id.exists' => 'L\'invent sélectionné est invalide.',

            'occupant_type.string' => 'Le type d\'occupant doit être une chaîne de caractères.',

            'occupant_id.uuid' => 'L\'ID de l\'occupant doit être un UUID valide.',

            'material_model.string' => 'Le modèle du matériel doit être une chaîne de caractères.',
            'material_label.string' => 'Le label du matériel doit être une chaîne de caractères.',

            'observation.string' => 'L\'observation doit être une chaîne de caractères.',

            'material_acquiry_date.date' => 'La date d\'acquisition doit être une date valide.',

            'material_acquiry_value.numeric' => 'La valeur d\'acquisition doit être un nombre.',
            'material_acquiry_value.min' => 'La valeur d\'acquisition ne peut pas être négative.',

            'code_immobilisation.string' => 'Le code d\'immobilisation doit être une chaîne de caractères.',
            'material_localisation.string' => 'La localisation doit être une chaîne de caractères.',
            'material_description.string' => 'La description du matériel doit être une chaîne de caractères.',

            'url_material_photo.url' => 'L\'URL de la photo du matériel doit être valide.',

            'material_designation_name.string' => 'La désignation du matériel doit être une chaîne de caractères.',

            "material_image_top.required" => "L'image du haut est requise.",
            "material_image_top.mimes" => "L'image doit être JPG ou PNG.",
            "material_image_top.max" => "L'image ne doit pas dépasser 2 Mo.",

            "material_image_down.required" => "L'image du bas est requise.",
            "material_image_down.mimes" => "L'image doit être JPG ou PNG.",
            "material_image_down.max" => "L'image ne doit pas dépasser 2 Mo.",

            "material_image_left.required" => "L'image de gauche est requise.",
            "material_image_left.mimes" => "L'image doit être JPG ou PNG.",
            "material_image_left.max" => "L'image ne doit pas dépasser 2 Mo.",

            "material_image_right.required" => "L'image de droite est requise.",
            "material_image_right.mimes" => "L'image doit être JPG ou PNG.",
            "material_image_right.max" => "L'image ne doit pas dépasser 2 Mo.",

            'is_actual.boolean' => 'Le champ "is_actual" doit être vrai ou faux.',

            'attributes.json' => 'Les attributs doivent être au format JSON valide.',
        ];
    }
}
