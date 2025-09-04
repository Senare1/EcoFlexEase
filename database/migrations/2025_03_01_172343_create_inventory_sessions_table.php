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
        Schema::create('inventory_sessions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string("name")->unique();
            $table->timestamp("start_date")->useCurrent();
            $table->timestamp("end_date")->nullable();
            $table->text("goals")->nullable();
            $table->boolean("is_closed")->default(false);
            $table->foreignUuid("chief_id")->nullable()->constrained("users")->onDelete("cascade");
            $table->softDeletes();
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_sessions');
    }
};
