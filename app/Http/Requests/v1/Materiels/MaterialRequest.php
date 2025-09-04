<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class MaterialRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Récupération de l'ID du matériel si existant (pour mise à jour)
        $materialId = $this->input('material_id') ?? $this->route('material');

        return [
            "material_id" => "sometimes|nullable|exists:materials,id",
            "designation_name" => "nullable|string|max:255",
            "code_immobilisation" => [
                "nullable",
                "string",
                "max:255",
                Rule::unique('materials')->ignore($materialId)
            ],
            "localisation" => "nullable|string|max:255",
            "state" => "required|string|in:Neuf,Usagé,Défectueux,En réparation,Hors service,En bon état",
            "acquiry_date" => "nullable|date",
            "acquiry_value" => "nullable|numeric|min:0|max:999999999999.99",
            "material_model_id" => "required|exists:material_models,id",
            "attributes" => "nullable|json",
            // "image_top" => "sometimes|image|mimes:jpeg,png,jpg,gif|max:2048",
            // "image_down" => "sometimes|image|mimes:jpeg,png,jpg,gif|max:2048",
            // "image_left" => "sometimes|image|mimes:jpeg,png,jpg,gif|max:2048",
            // "image_right" => "sometimes|image|mimes:jpeg,png,jpg,gif|max:2048",
        ];
    }

    public function messages(): array
    {
        return [
            "material_id.exists" => "Le matériel spécifié n'existe pas.",
            "designation_name.string" => "Le nom de la désignation doit être une chaîne de caractères.",
            "code_immobilisation.string" => "Le code d'immobilisation doit être une chaîne de caractères.",
            "code_immobilisation.unique" => "Ce code d'immobilisation est déjà utilisé.",
            "localisation.string" => "La localisation doit être une chaîne de caractères.",
            "state.required" => "L'état est requis.",
            "state.string" => "L'état doit être une chaîne de caractères.",
            "state.in" => "L'état sélectionné n'est pas valide.",
            "acquiry_date.date" => "La date d'acquisition doit être une date valide.",
            "acquiry_value.numeric" => "La valeur d'acquisition doit être un nombre.",
            "acquiry_value.min" => "La valeur d'acquisition ne peut pas être négative.",
            "acquiry_value.max" => "La valeur d'acquisition est trop élevée.",
            "material_model_id.required" => "Le modèle de matériel est requis.",
            "material_model_id.exists" => "Le modèle de matériel sélectionné est invalide.",
            "attributes.json" => "Les attributs doivent être un JSON valide.",
            // "image_*.image" => "Le fichier doit être une image valide.",
            // "image_*.mimes" => "Seuls les formats JPEG, PNG, JPG et GIF sont autorisés.",
            // "image_*.max" => "L'image ne doit pas dépasser 2Mo.",
        ];
    }

    public function prepareForValidation()
    {
        // Pour la mise à jour, on merge material_id si présent dans la route
        if ($this->route('material')) {
            $this->merge([
                'material_id' => $this->route('material')->id
            ]);
        }
    }
}
