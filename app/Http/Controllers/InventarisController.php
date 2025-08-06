<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\InventarisModel;

class InventarisController extends Controller
{
    public function index()
    {
        return view('inventaris.index');
    }

    public function getData()
    {
        $data = InventarisModel::all();
        return response()->json(['data' => $data]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'kode_barang' => 'required|unique:inventaris,kode_barang',
            'nama_barang' => 'required',
            'jumlah' => 'required|integer',
            'kondisi' => 'required|in:Baik,Rusak Ringan,Rusak Berat',
            'lokasi' => 'required',
        ]);

        InventarisModel::create($request->all());

        return response()->json(['message' => 'Data berhasil ditambahkan']);
    }

    public function edit($id)
    {
        $data = InventarisModel::findOrFail($id);
        return response()->json($data);
    }

    public function update(Request $request, $id)
    {
        $data = InventarisModel::findOrFail($id);

        $request->validate([
            'kode_barang' => 'required|unique:inventaris,kode_barang,' . $id,
            'nama_barang' => 'required',
            'jumlah' => 'required|integer',
            'kondisi' => 'required|in:Baik,Rusak Ringan,Rusak Berat',
            'lokasi' => 'required',
        ]);

        $data->update($request->all());

        return response()->json(['message' => 'Data berhasil diupdate']);
    }

    public function destroy($id)
    {
        $item = InventarisModel::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Data berhasil dihapus']);
    }
}
