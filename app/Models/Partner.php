<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Partner extends Model
{
    protected $fillable = ["name", "last","phone","email","share", "project_id"];

     protected $casts = [
    'created_at' => 'date:Y-m-d',
];
}
 