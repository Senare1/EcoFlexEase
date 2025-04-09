<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('affiliates', function (Blueprint $table) {
            // Supprimer d'abord la contrainte de clé étrangère
            $table->dropForeign(['manager_id']);

            // Rendre la colonne nullable
            $table->uuid('manager_id')->nullable()->change();

            // Réajouter la contrainte de clé étrangère
            $table->foreign('manager_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::table('affiliates', function (Blueprint $table) {
            // Supprimer à nouveau la contrainte avant de revenir en arrière
            $table->dropForeign(['manager_id']);

            // Revenir à la colonne ancienne
            $table->uuid('manager_id')->nullable()->change();

            // Réajouter la contrainte de clé étrangère
            $table->foreign('manager_id')->references('id')->on('users')->onDelete('cascade');
        });
    }
};

