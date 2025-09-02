<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PegawaiModel extends Model
{
    use HasUuids, HasFactory;

    protected $table = 't_pegawai';
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'nama',
        'tempat_lahir',
        'tanggal_lahir',
        'jenis_kelamin',
        'agama',
        'kelurahan_id',
        'kecamatan_id',
        'provinsi_id',
    ];

    protected $casts = [
        'tanggal_lahir' => 'datetime:d/m/Y',
    ];

    public function kelurahan(): BelongsTo
    {
        return $this->belongsTo(KelurahanModel::class, 'kelurahan_id');
    }

    public function kecamatan(): BelongsTo
    {
        return $this->belongsTo(KecamatanModel::class, 'kecamatan_id');
    }

    public function provinsi(): BelongsTo
    {
        return $this->belongsTo(ProvinsiModel::class, 'provinsi_id');
    }
}
