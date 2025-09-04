<?php

namespace App\Http\Requests\Utilisateurs;

use Illuminate\Foundation\Http\FormRequest;

class RoleRequest extends FormRequest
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
            'name'=>'string|required|unique:roles,name',
            'description'=>"string |nullable"
        ];
        if($this->isMethod('patch') || $this->isMethod('put')){
            $rules = [
                'name'=>'string',
                'description'=>"string|nullable"
            ];
        }
        return $rules;
    }

    public function messages() {
        return [

            'name.required' => 'Le nom du rôle est obligatoire.',
            'name.unique' => 'Ce nom de rôle existe déjà.',
            'description.string' => 'La description doit être une chaîne de caractères.'
        ];
    }
}
