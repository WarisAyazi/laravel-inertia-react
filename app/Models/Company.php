<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    protected $fillable = ["com_name"];

     protected $casts = [
    'created_at' => 'date:Y-m-d',
];
}
