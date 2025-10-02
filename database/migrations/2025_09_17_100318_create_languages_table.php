<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('languages', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->char('code', 2)->comment('ISO 639-1 code, e.g., en, fr');
            $table->string('name')->comment('Full name of the language');
            $table->string('native_name')->comment('Native name of the language')->nullable();
            $table->json("attributes")->nullable()->comment("Additional language attributes");
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('languages');
    }
};
