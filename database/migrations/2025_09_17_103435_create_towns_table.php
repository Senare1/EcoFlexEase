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
        Schema::create('towns', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("name")->unique();
            $table->string("postal_code")->nullable()->comment("Postal code of the town");
            $table->string('latitude', 10, 8)->nullable()->comment('Geographical latitude of the town');
            $table->string('longitude', 11, 8)->nullable()->comment('Geographical longitude of the town');
            $table->foreignUuid("affiliate_id")->constrained("affiliates","id")->cascadeOnDelete()->comment("Affiliate to which the town belongs");
            $table->json('attributes')->nullable()->comment('Additionnal attributes for the town');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('towns');
    }
};
