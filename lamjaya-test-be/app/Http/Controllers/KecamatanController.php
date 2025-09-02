<?php

namespace App\Http\Controllers;

use App\Models\KecamatanModel;
use Illuminate\Http\Request;

class KecamatanController extends Controller
{
    public function index()
    {
        $kecamatan = KecamatanModel::all();
        return response()->json($kecamatan);
    }

    public function show(string $id)
    {
        $kecamatan = KecamatanModel::find($id);
        if (!$kecamatan) {
            return response()->json(['message' => 'Kecamatan tidak ditemukan'], 404);
        }
        return response()->json($kecamatan);
    }

    public function store(Request $request)
    {
        $kecamatan = KecamatanModel::create($request->all());
        return response()->json($kecamatan, 201);
    }

    public function update(Request $request, string $id)
    {
        $kecamatan = KecamatanModel::find($id);
        if (!$kecamatan) {
            return response()->json(['message' => 'Kecamatan yang anda cari tidak ada', 404]);
        }
        $kecamatan->update($request->all());
        return response()->json($kecamatan);
    }

    public function destroy(string $id)
    {
        $kecamatan = KecamatanModel::find($id);
        if (!$kecamatan) {
            return response()->json(['message' => 'Kecamatan tidak ada', 404]);
        }
        $kecamatan->delete();
        return response()->json(['message' => 'Kecamatan berhasil dihapus']);
    }
}
