<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MoneySection extends Model
{
        protected $fillable = ["partner_id", "project_id","money_id"];
        public $timestamps = false; 

}
