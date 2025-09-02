<?php

namespace App\Http\Controllers;

use App\Models\PegawaiModel;
use Illuminate\Http\Request;

class PegawaiController extends Controller
{
    public function index()
    {
        $pegawai = PegawaiModel::with(['kelurahan', 'kecamatan', 'provinsi'])->get();
        return response()->json($pegawai);
    }

    public function show(string $id)
    {
        $pegawai = PegawaiModel::find($id);
        if (!$pegawai) {
            return response()->json(['message' => 'Pegawai tidak ditemukan'], 404);
        }
        return response()->json($pegawai);
    }

    public function store(Request $request)
    {
        $pegawai = PegawaiModel::create($request->all());
        return response()->json($pegawai, 201);
    }

    public function update(Request $request, string $id)
    {
        $pegawai = PegawaiModel::find($id);
        if (!$pegawai) {
            return response()->json(['message' => 'Pegawai yang anda cari tidak ada', 404]);
        }
        $pegawai->update($request->all());
        return response()->json($pegawai);
    }

    public function destroy(string $id)
    {
        $pegawai = PegawaiModel::find($id);
        if (!$pegawai) {
            return response()->json(['message' => 'Pegawai tidak ada', 404]);
        }
        $pegawai->delete();
        return response()->json(['message' => 'Pegawai berhasil dihapus']);
    }
}
