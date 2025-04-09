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
        Schema::table('materials', function (Blueprint $table) {
            $table->string("image_top")->nullable()->after('acquiry_value');
            $table->string("image_down")->nullable()->after('image_top');
            $table->string("image_left")->nullable()->after('image_down');
            $table->string("image_right")->nullable()->after('image_left');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('materials', function (Blueprint $table) {
            if (Schema::hasColumn('materials', 'image_top') && 
                Schema::hasColumn('materials', 'image_down') && 
                Schema::hasColumn('materials', 'image_left') && 
                Schema::hasColumn('materials', 'image_right')) {
                $table->dropColumn(['image_top', 'image_down', 'image_left', 'image_right']);
            }
        });
    }
};
