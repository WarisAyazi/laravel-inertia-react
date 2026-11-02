<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Income extends Model
{
    protected $fillable = ["who", "type", "how_much", "which_part", "project_id"];

     protected $casts = [
    'created_at' => 'date:Y-m-d',
];
    
}
