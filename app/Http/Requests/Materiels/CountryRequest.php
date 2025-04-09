<?php

namespace App\Http\Requests\Materiels;

use Illuminate\Foundation\Http\FormRequest;

class CountryRequest extends FormRequest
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
            "name"=>"string|required|unique:countries,name",
            "countryCode"=>"string|required",
            "language"=>"string|required",
        ];
        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules = [
                "name"=>"string",
                "countryCode"=>"string",
                "language"=>"string",
            ];
        }
        return $rules;
    }

    public function messages()
    {
        return [
            "name.string"=>"Le nom du pays doit être une chaîne de caractère.",
            "name.required"=>"Le nom du pays est requis.",
            "name.unique"=>"Ce nom existe déjà.",
            "countryCode.string"=>"Le code du pays doit être une chaîne de caractère.",
            "countryCode.required"=>"Le code du pays est requis.",
            "language.string"=>"La langue du pays doit être une chaîne de caractère.",
            "language.required"=>"La langue du pays est requise.",
        ];
    }
}
