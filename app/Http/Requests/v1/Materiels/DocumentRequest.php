<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class DocumentRequest extends FormRequest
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
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'path' => 'required|file|mimes:pdf,docx,xlsx,pptx,txt|max:2048',            'type' => 'required|in:pdf,docx,xlsx,pptx,txt',
            'motive_id' => 'nullable|exists:motives,id',
            'attributes' => 'nullable|json',
        ];

        if ($this->isMethod('patch') || $this->isMethod('put')) {
            // Pour la mise à jour, les champs peuvent être optionnels
            $rules = [
                'title' => 'sometimes|string|max:255',
                'path' => 'sometimes|string|max:255',
                'type' => 'sometimes|file|mimes:pdf,docx,xlsx,pptx,txt|max:2048',
                'motive_id' => 'nullable|exists:motives,id',
                'attributes' => 'nullable|json',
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
            'title.required' => 'Le titre est obligatoire.',
            'title.string' => 'Le titre doit être une chaîne de caractères.',
            'title.max' => 'Le titre ne doit pas dépasser 255 caractères.',
            'path.file' => 'Le fichier doit être un fichier valide.',
            'path.mimes' => 'Le fichier doit être de type : pdf, docx, xlsx, pptx, txt.',
            'path.max' => 'Le fichier ne doit pas dépasser 2048 Ko.',
            'type.required' => 'Le type de fichier est obligatoire.',
            'type.string' => 'Le type de fichier doit être une chaîne de caractères.',
            'type.in' => 'Le type de fichier doit être l’un des suivants : pdf, docx, xlsx, pptx, txt.',
            'motive_id.exists' => 'Le motif sélectionné n’est pas valide.',
            'attributes.json' => 'Les attributs doivent être un JSON valide.',
        ];
    }
}
