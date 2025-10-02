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
        Schema::create('departments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("name")->unique();
            $table->string('email',191)->nullable()->comment('Contact email of the department');
            $table->string('phone_number', 15)->nullable()->comment('Contact phone number of the department');
            $table->longText("description")->nullable()->comment("Detailed description of the department");
            $table->foreignUuid("manager_id")->nullable()->constrained("users","id")->nullOnDelete()->comment("User ID of the department manager");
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
        Schema::dropIfExists('departments');
    }
};
