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
        Schema::create('materials', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("designation_name")->nullable();
            $table->string("code_immobilisation")->nullable()->unique();
            $table->string("localisation")->nullable();
            $table->string('status')->default('Présent');
            $table->string('state')->default('Neuf');
            $table->string("url_photo")->nullable();
            $table->timestamp("acquiry_date")->nullable();
            $table->decimal("acquiry_value", 15, 2)->nullable();
            $table->boolean("is_granted")->default(false);
            $table->boolean("is_downgraded")->default(false);
            $table->foreignUuid("material_model_id")->constrained("material_models")->onDelete("cascade");
            $table->json("attributes")->nullable();
            $table->softDeletes();
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('materials');
    }
};
