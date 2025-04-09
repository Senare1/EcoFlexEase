<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class MaterialRequest extends FormRequest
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
     */
    public function rules(): array
    {
        $rules = [
            "designation_name" => "nullable|string|max:255",
            "code_immobilisation" => "nullable|string|max:255|unique:materials,code_immobilisation",
            "localisation" => "nullable|string|max:255",
            // "status" => "required|string|in:Présent,Abcsent,Hors service,En transfert,En maintenance",
            "state" => "required|string|in:Neuf,Usagé,Défectueux,En réparation,Hors service,En bon état",
            "url_photo" => "nullable|url",
            "acquiry_date" => "nullable|date",
            "acquiry_value" => "nullable|numeric|min:0|max:999999999999.99",
            "is_granted" => "boolean",
            "is_downgraded" => "boolean",
            "material_model_id" => "required|exists:material_models,id",
            "attributes" => "nullable|json",
            // "image_top" => "image|mimes:pdf,jpg,png|max:2048",
            // "image_down" => "image|mimes:pdf,jpg,png|max:2048",
            // "image_left" => "image|mimes:pdf,jpg,png|max:2048",
            // "image_right" => "image|mimes:pdf,jpg,png|max:2048",
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                "designation_name" => "sometimes|string|max:255",
                "code_immobilisation" => "sometimes|string|max:255|unique:materials,code_immobilisation," . $this->route('material'),
                "localisation" => "sometimes|string|max:255",
                // "status" => "sometimes|string|in:Présent,Absent,Hors service,En transfert,En maintenance",
                "state" => "sometimes|string|in:Neuf,Usagé,Défectueux,En réparation,Hors service,En bon état",
                "url_photo" => "sometimes|url",
                "acquiry_date" => "sometimes|date",
                "acquiry_value" => "sometimes|numeric|min:0|max:999999999999.99",
                "is_granted" => "sometimes|boolean",
                "is_downgraded" => "sometimes|boolean",
                "material_model_id" => "sometimes|exists:material_models,id",
                "attributes" => "sometimes|json",
            ];
        }

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            "designation_name.string" => "Le nom de la désignation doit être une chaîne de caractères.",
            "code_immobilisation.required" => "Le code d'immobilisation est requis.",
            "code_immobilisation.string" => "Le code d'immobilisation doit être une chaîne de caractères.",
            "code_immobilisation.unique" => "Ce code d'immobilisation est déjà utilisé.",
            "localisation.string" => "La localisation doit être une chaîne de caractères.",
            // "status.required" => "Le statut est requis.",
            // "status.string" => "Le statut doit être une chaîne de caractères.",
            // "status.in" => "Le statut doit être 'Présent', 'Absent' ou 'Hors service'.",
            "state.required" => "L'état est requis.",
            "state.string" => "L'état doit être une chaîne de caractères.",
            "state.in" => "L'état doit être 'Neuf', 'Usagé' ou 'Défectueux'.",
            "url_photo.url" => "L'URL de la photo doit être valide.",
            "acquiry_date.date" => "La date d'acquisition doit être une date valide.",
            "acquiry_value.numeric" => "La valeur d'acquisition doit être un nombre.",
            "acquiry_value.min" => "La valeur d'acquisition ne peut pas être négative.",
            "acquiry_value.max" => "La valeur d'acquisition est trop élevée.",
            "is_granted.boolean" => "Le champ 'attribué' doit être vrai ou faux.",
            "is_downgraded.boolean" => "Le champ 'déclassé' doit être vrai ou faux.",
            "material_model_id.required" => "Le modèle de matériel est requis.",
            "material_model_id.exists" => "Le modèle de matériel sélectionné est invalide.",
            "attributes.json" => "Les attributs doivent être un JSON valide.",

            // "image.required" => "Le fichier est requis.",
            // "image.mimes" => "Le fichier doit être un PDF, JPG ou PNG.",
            // "image_top.max" => "Le fichier ne doit pas dépasser 2 Mo.",

            // "image_top.required" => "Le fichier est requis.",
            // "image_top.mimes" => "Le fichier doit être un PDF, JPG ou PNG.",
            // "image_down.max" => "Le fichier ne doit pas dépasser 2 Mo.",

            // "image_down.required" => "Le fichier est requis.",
            // "image.mimes" => "Le fichier doit être un PDF, JPG ou PNG.",
            // "image_down.max" => "Le fichier ne doit pas dépasser 2 Mo.",

            // "image_right.required" => "Le fichier est requis.",
            // "image_right.mimes" => "Le fichier doit être un PDF, JPG ou PNG.",
            // "image_right.max" => "Le fichier ne doit pas dépasser 2 Mo.",
        ];
    }
}
