<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Output extends Model
{
    protected $fillable = ["who", "which_part", "how_much", 'type', 'project_id'];    

     protected $casts = [
    'created_at' => 'date:Y-m-d -- m:s',
    'updated_at' => 'date:Y-m-d -- m:s',
];
}
