<?php

use App\Http\Controllers\KecamatanController;
use App\Http\Controllers\KelurahanController;
use App\Http\Controllers\PegawaiController;
use App\Http\Controllers\ProvinsiController;
use Illuminate\Support\Facades\Route;

Route::group(['prefix' => 'v1'], function () {
  Route::apiResource('pegawai', PegawaiController::class);
  Route::apiResource('provinsi', ProvinsiController::class);
  Route::apiResource('kecamatan', KecamatanController::class);
  Route::apiResource('kelurahan', KelurahanController::class);
});
