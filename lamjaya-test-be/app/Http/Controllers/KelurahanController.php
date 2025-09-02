<?php

namespace App\Http\Controllers;

use App\Models\KelurahanModel;
use Illuminate\Http\Request;

class KelurahanController extends Controller
{
    public function index()
    {
        $kelurahan = KelurahanModel::with(['kecamatan'])->get();
        return response()->json($kelurahan);
    }

    public function show(string $id)
    {
        $kelurahan = KelurahanModel::find($id);
        if (!$kelurahan) {
            return response()->json(['message' => 'Kelurahan tidak ditemukan'], 404);
        }
        return response()->json($kelurahan);
    }

    public function store(Request $request)
    {
        $keluarahan = KelurahanModel::create($request->all());
        return response()->json($keluarahan, 201);
    }

    public function update(Request $request, string $id)
    {
        $keluarahan = KelurahanModel::find($id);
        if (!$keluarahan) {
            return response()->json(['message' => 'Kelurahan yang anda cari tidak ada', 404]);
        }
        $keluarahan->update($request->all());
        return response()->json($keluarahan);
    }

    public function destroy(string $id)
    {
        $keluarahan = KelurahanModel::find($id);
        if (!$keluarahan) {
            return response()->json(['message' => 'Kelurahan tidak ada', 404]);
        }
        $keluarahan->delete();
        return response()->json(['message' => 'Kelurahan berhasil dihapus']);
    }
}
