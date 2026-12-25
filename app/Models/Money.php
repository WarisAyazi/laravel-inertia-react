<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Money extends Model
{
    protected $fillable = ["rate", "money_af","money_us"];
     protected $casts = [
    'created_at' => 'datetime:Y-m-d H:i',
    'updated_at' => 'datetime:Y-m-d H:i',
];
}
