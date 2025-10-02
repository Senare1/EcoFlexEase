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
        Schema::create('partitions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("name")->unique();
            $table->string('email',191)->nullable()->comment('Contact email of the partition');
            $table->string('phone_number', 15)->nullable()->comment('Contact phone number of the partition');
            $table->foreignUuid("manager_id")->nullable()->constrained("users","id")->nullOnDelete()->comment("User ID of the partition manager");
            $table->foreignUuid("department_id")->nullable()->constrained("departments","id")->nullOnDelete()->comment("Department to which the partition belongs");
            $table->foreignUuid("agency_id")->nullable()->constrained("agencies","id")->nullOnDelete()->comment("Agency to which the partition belongs");
            $table->longText("description")->nullable()->comment("Detailed description of the partition");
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
        Schema::dropIfExists('partitions');
    }
};
