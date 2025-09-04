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
        Schema::create('grantings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->timestamp("granting_date")->useCurrent();
            $table->timestamp("expire_date")->nullable();
            $table->uuidMorphs("beneficiary");
            $table->foreignUuid("granting_motive_id")->nullable()->constrained("granting_motives")->onDelete("cascade");
            $table->foreignUuid("material_id")->constrained("materials")->onDelete('cascade');
            $table->boolean("is_actual")->default(true);
            $table->string('state')->default('Neuf');
            $table->string("image_top")->nullable();
            $table->string("image_down")->nullable();
            $table->string("image_left")->nullable();
            $table->string("image_right")->nullable();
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
        Schema::dropIfExists('grantings');
    }
};
