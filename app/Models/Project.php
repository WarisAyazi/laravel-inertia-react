<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = ["name", "type",'task', "priority",'duration', "start_date", 'due_date', 'status'];

     protected $casts = [
    'created_at' => 'date:Y-m-d:m-s',
];
}
