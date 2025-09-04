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
        Schema::create('inventories', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->timestamp("inventory_date")->useCurrent();
            $table->foreignUuid("material_id")->constrained("materials")->onDelete("cascade");
            $table->string('material_status')->default('Présent');
            $table->string('material_state')->default('Neuf');
            $table->foreignUuid("inventory_session_id")->constrained("inventory_sessions")->onDelete("cascade");
            $table->foreignUuid("inventor_id")->constrained("users")->onDelete("cascade");
            $table->nullableUuidMorphs("occupant");
            $table->string("material_model")->nullable();
            $table->string("material_label")->nullable();
            $table->longText("observation")->nullable();
            $table->timestamp("material_acquiry_date")->nullable();
            $table->decimal("material_acquiry_value", 15, 2)->nullable();
            $table->string("code_immobilisation")->nullable();
            $table->string("material_localisation")->nullable();
            $table->longText("material_description")->nullable();
            $table->string("url_material_photo")->nullable();
            $table->string("material_designation_name")->nullable();
            $table->boolean("is_actual")->default(false);
            $table->string("material_image_top")->nullable();
            $table->string("material_image_down")->nullable();
            $table->string("material_image_left")->nullable();
            $table->string("material_image_right")->nullable();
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
        Schema::dropIfExists('inventories');
    }
};
