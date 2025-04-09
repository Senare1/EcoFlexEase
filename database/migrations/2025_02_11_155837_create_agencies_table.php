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
            $table->uuid('id')->primary();
            $table->string("name")->unique();
            $table->string("email")->unique();
            $table->foreignUuid("affiliate_id")
                ->constrained("affiliates","id")
                ->onDelete("cascade");
            $table->foreignUuid("town_id")
                ->constrained("towns","id")
                ->onDelete("cascade");
            $table->foreignUuid("manager_id")
                ->nullable()
                ->constrained("users","id")
                ->onDelete("cascade");
            $table->json("attributes"
                )->nullable();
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
