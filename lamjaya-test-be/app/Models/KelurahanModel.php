<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KelurahanModel extends Model
{
    use HasUuids, HasFactory;

    protected $table = 't_kelurahan';
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'kode',
        'nama',
        'kecamatan_id',
        'active',
    ];

    public function kecamatan(): BelongsTo
    {
        return $this->belongsTo(KecamatanModel::class, 'kecamatan_id');
    }
}
