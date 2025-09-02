<?php

namespace App\Http\Controllers;

use App\Models\ProvinsiModel;
use Illuminate\Http\Request;

class ProvinsiController extends Controller
{
    public function index()
    {
        $provinsi = ProvinsiModel::all();
        return response()->json($provinsi);
    }

    public function show(string $id)
    {
        $provinsi = ProvinsiModel::find($id);
        if (!$provinsi) {
            return response()->json(['message' => 'Provinsi tidak ditemukan'], 404);
        }
        return response()->json($provinsi);
    }

    public function store(Request $request)
    {
        $provisnsi = ProvinsiModel::create($request->all());
        return response()->json($provisnsi, 201);
    }

    public function update(Request $request, string $id)
    {
        $provinsi = ProvinsiModel::find($id);
        if (!$provinsi) {
            return response()->json(['message' => 'Provinsi yang anda cari tidak ada', 404]);
        }
        $provinsi->update($request->all());
        return response()->json($provinsi);
    }

    public function destroy(string $id)
    {
        $provinsi = ProvinsiModel::find($id);
        if (!$provinsi) {
            return response()->json(['message' => 'Provinsi tidak ada', 404]);
        }
        $provinsi->delete();
        return response()->json(['message' => 'Provinsi berhasil dihapus']);
    }
}
