<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
           // $table->enum('bookingStatus', ['economy', 'VIP', 'super']);
          //  $table->date('bookingDate')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->date('bookingDate')->default(DB::raw('CURRENT_DATE'));
            $table->integer('numbers');
            $table->string('pickUpLocation');
            $table->string('dropOffLocation');
            $table->date('pickdate');
            $table->string('pickupTime');
            //$table->enum('status', ['pending', 'confirmed', 'rejected'])->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
