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
            $table->timestamp('start_date')->useCurrent()->comment("Start date and time of the occupation");
            $table->timestamp('end_date')->nullable()->comment("End date and time of the occupation, null if ongoing");
            $table->foreignUuid("office_id")->constrained("offices","id")->cascadeOnDelete()->comment("Office being occupied");
            $table->foreignUuid("user_id")->constrained("users","id")->cascadeOnDelete()->comment("User occupying the office");
            $table->longText("reason")->nullable()->comment("Reason of the occupation, e.g., 'Project Meeting', 'Client Visit'");
            $table->boolean('is_current')->default(true)->comment('Indicates if the occupation is current (true) or past (false)');
            $table->json("attributes")->nullable()->comment("Additional attributes for the occupation");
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
