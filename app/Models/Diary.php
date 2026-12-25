<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Diary extends Model
{
    protected $fillable  = ["who", "which_part","rate", "money_af","money_us", 'project_id'];

    protected $casts = [
    'created_at' => 'datetime:Y-m-d H:i',
    'updated_at' => 'datetime:Y-m-d H:i',
];
}
