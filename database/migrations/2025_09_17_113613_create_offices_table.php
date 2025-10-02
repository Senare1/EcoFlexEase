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
        Schema::create('offices', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("number")->unique()->comment("Unique identifier for the office, e.g., '101A'");
            $table->string("floor")->nullable()->comment("Floor where the office is located, e.g., '1st', '2nd'");
            $table->string("wing")->nullable()->comment("Wing of the building, e.g., 'Right', 'Left'");
            $table->string("door_number")->nullable()->comment("Door number of the office, e.g0, Office 12B");
            $table->foreignUuid("partition_id")->constrained("partitions","id")->cascadeOnDelete()->comment("Partition to which the office belongs");
            $table->json("attributes")->nullable()->comment("Additional attributes for the office");
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('offices');
    }
};
