<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('offices', function (Blueprint $table) {
            $table->string('address')->nullable()->after('number'); // Ajoute la colonne après 'id'
        });
    }

    public function down(): void
    {
        Schema::table('offices', function (Blueprint $table) {
            $table->dropColumn('address'); // Supprime la colonne en cas de rollback
        });
    }
};
