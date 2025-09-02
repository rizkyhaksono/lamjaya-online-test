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
        Schema::create('t_pegawai', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('tempat_lahir');
            $table->date('tanggal_lahir')->nullable();
            $table->string('jenis_kelamin');
            $table->string('agama');
            $table->string('alamat');
            $table->uuid('kelurahan_id');
            $table->uuid('kecamatan_id');
            $table->uuid('provinsi_id');
            $table->timestamps();

            $table->foreign('kelurahan_id')->references('id')->on('t_kelurahan');
            $table->foreign('kecamatan_id')->references('id')->on('t_kecamatan');
            $table->foreign('provinsi_id')->references('id')->on('t_provinsi');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('t_pegawai');
    }
};
