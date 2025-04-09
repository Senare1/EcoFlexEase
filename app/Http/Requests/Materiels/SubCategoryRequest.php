<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class SubCategoryRequest extends FormRequest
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
        $rules = [
            "name"=>"required|string|unique:sub_categories,name",
            "description"=>"string|nullable",
            "category_id"=>"required|exists:categories,id"
        ];

        if($this->isMethod('patch') || $this->isMethod('put')){
            $rules = [
                "name"=>"string",
                "description"=>"string|nullable",
                "category_id"=>"exists:categories,id"
            ];
        }

        return $rules;
    }

    public function messages()
    {
        return [
            "name.required"=>"Le nom est réquis.",
            "name.string"=>"La sous-categorie doit être une chaine de caractère.",
            "name.unique"=>"Cette sous-categorie existe déja.",
            "description.string"=>"La description doit être un texte.",
            "category_id.exists"=>"Cette catégorie est introuvable.",
            "category_id.required"=>"La catégorie est requise."
        ];
    }
}
