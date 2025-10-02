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
        Schema::create('agencies', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string('name')->unique();
            $table->string('email',191)->unique();
            $table->string('phone_number', 15)->nullable()->comment('Contact phone number of the agency');
            $table->foreignUuid("manager_id")->nullable()->constrained("users","id")->nullOnDelete()->comment("User ID of the agency manager");
            $table->foreignUuid("town_id")->nullable()->constrained("towns","id")->nullOnDelete()->comment("Town where the agency is located");
            $table->string('latitude', 10, 8)->nullable()->comment('Geographical latitude of the agency');
            $table->string('longitude', 11, 8)->nullable()->comment('Geographical longitude of the agency');
            $table->string('address')->nullable()->comment('Physical address of the agency');
            $table->json("attributes")->nullable()->comment("Additional agency attributes");
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('agencies');
    }
};
