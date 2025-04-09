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
        Schema::create('occupations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->timestamp("startDate")->useCurrent();
            $table->timestamp("endDate")->nullable();
            $table->string("motive")
                ->nullable();
            $table->foreignUuid("office_id")
                ->constrained("offices","id")
                ->onDelete("cascade");
            $table->foreignUuid("user_id")
                ->constrained("users","id")
                ->onDelete("cascade");
            $table->json("attributes")
                ->nullable();
            $table->boolean("isActual")->default(true);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('occupations');
    }
};
