<?php

namespace App\Http\Requests\Utilisateurs;

use Illuminate\Foundation\Http\FormRequest;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function rules(): array
    {
        $rules = [
            'fullName'=>"required|string",
            "email"=>"string|email|required|unique:users,email",
            "registerNumber"=>"string|required|min:6|max:8|unique:users,registerNumber",
            'password'=>'string|confirmed|required',
            "role_id"=>"required|exists:roles,id"
        ];

        if($this->isMethod('put') || $this->isMethod('patch')){
            $rules = [
                'fullName'=>"string",
                "email"=>"string|email",
                "registerNumber"=>"string|min:6|max:8",
                // 'password'=>'string|confirmed|required',
                "role_id"=>"exists:roles,id"
            ];
        }

        return $rules;
    }

    public function messages() {
        return [
            'fullName.required' => 'Votre nom complet est obligatoire.',
            'fullName.string' => 'Le nom complet doit être en chaine de caractère.',
            'email.string' => 'Le mail doit être une chaîne de caractères.',
            'email.required'=>"Votre adresse email est requis",
            'email.unique'=>"Ce mail existe deja",
            'email.email'=>"Le mail n'est pas valide",
            "password.string"=>"Le mot de passe doit être une chaine de caratère",
            "password.confirmed"=>"Veiller confirmer votre mot de passe",
            "password.required"=>"Le mot de passe est requis",
            'registerNumber.required'=>"Le nom de votre matricule est requis",
            'registerNumber.unique'=>"Ce matricule existe deja",
            "registerNumber.string"=>"Le matricule doit ête en chaine de caratère",
            'role_id.required' => 'Le champ rôle est obligatoire.',
            'role_id.exists' => 'Le rôle sélectionné n\'existe pas.'
        ];
    }
}
