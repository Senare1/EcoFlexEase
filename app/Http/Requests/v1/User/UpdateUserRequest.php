<?php

namespace App\Http\Requests\v1\User;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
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
        return [
            'full_name' => 'sometimes|string|max:255',
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $this->user->id,
            'register_number' => 'sometimes|string|max:100|unique:users,register_number,' . $this->user->id,
            'phone_number' => 'sometimes|string|max:15|unique:users,phone_number,' . $this->user->id,
            'password' => 'sometimes|string|min:8|confirmed',
            'profil_id' => 'sometimes|exists:profils,id',
            'attributes' => 'nullable|array',
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.string' => 'The full name must be a string.',
            'full_name.max' => 'The full name may not be greater than 255 characters.',
            'email.string' => 'The email must be a string.',
            'email.email' => 'The email must be a valid email address.',
            'email.max' => 'The email may not be greater than 255 characters.',
            'email.unique' => 'The email has already been taken.',
            'register_number.string' => 'The register number must be a string.',
            'register_number.max' => 'The register number may not be greater than 100 characters.',
            'register_number.unique' => 'The register number has already been taken.',
            'phone_number.string' => 'The phone number must be a string.',
            'phone_number.max' => 'The phone number may not be greater than 15 characters.',
            'phone_number.unique' => 'The phone number has already been taken.',
            'password.string' => 'The password must be a string.',
            'password.min' => 'The password must be at least 8 characters.',
            'password.confirmed' => 'The password confirmation does not match.',
            'profil_id.exists' => 'The selected profil ID is invalid.',
            'attributes.array' => 'The attributes must be an array.',
        ];
    }
}
