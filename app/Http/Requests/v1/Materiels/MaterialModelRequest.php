<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class MaterialModelRequest extends FormRequest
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
            "sub_category_id"=>"required|exists:sub_categories,id"
        ];

        if($this->isMethod('patch') || $this->isMethod('put')){
            $rules = [
                "name"=>"string",
                "description"=>"string|nullable",
                "sub_category_id"=>"exists:sub_categories,id"
            ];
        }

        return $rules;
    }

    public function messages()
    {
        return [
            "name.string"=>"Le modèle doit être une chaine de caractère.",
            "description.string"=>"La description doit être un texte.",
            "sub_category_id.exists"=>"Cette sous-catégorie n'existe pas"
        ];
    }
}
