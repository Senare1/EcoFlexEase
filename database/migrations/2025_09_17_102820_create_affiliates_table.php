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
    Schema::create('affiliates', function (Blueprint $table) {
        $table->uuid('id')->primary();
        $table->string("name")->unique();
        $table->string("code")->unique()->comment("Unique affiliate code for country or region");
        $table->string("contact_email",191)->nullable()->comment("Primary contact email for the affiliate");
        $table->string("contact_phone", 16)->nullable()->comment("Primary contact phone number for the affiliate");
        $table->string("website")->nullable()->comment("Affiliate's official website URL");
        $table->decimal('latitude', 10, 8)->nullable()->comment('Geographical latitude of the affiliate\'s location');
        $table->decimal('longitude', 11, 8)->nullable()->comment('Geographical longitude of the affiliate\'s location');
        $table->string("head_office")->nullable()->comment("Location of the affiliate's head office");
        $table->string("country")->nullable()->comment("Country where the affiliate operates");
        $table->foreignUuid("manager_id")->nullable()->constrained("users","id")->nullOnDelete()->comment("User ID of the affiliate manager");
        $table->foreignUuid("language_id")->nullable()->constrained("languages","id")->nullOnDelete()->comment("Primary language used by the affiliate");
        $table->json("attributes")->nullable()->comment("Additional affiliate attributes");
        $table->softDeletes();
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('affiliates');
    }
};
