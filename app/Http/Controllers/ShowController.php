<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ShowController extends Controller
{
    public function ShowPartner(string $id)
    {
        $subPartners = Partner::select("partners.*")->where('project_id', $id)->get();
        $mainPartners = Partner::select("partners.*")->where('project_id',"=", null)->get();
        
        return Inertia::render("Features/project/ProjectPartner", [
            "mainPartners"=> $mainPartners,
            "subPartners"=> $subPartners,
            "projectId"=>$id
        ]);
    }

    public function CreatePartner(string $id){
            return Inertia::render("Features/partner/PartnerForm",[
                "id"=> $id
            ]);

    }

    public function OutputForm(string $id)
    {
        $partners = Partner::all();
        return Inertia::render("Features/output/OutputForm",[
            "id"=> $id,
            "partners"=>$partners
            ]);
        
    }   


    public function IncomeForm(string $id)
    {
        $partners = Partner::all();
        return Inertia::render("Features/income/IncomeForm",[
            "partners"=>$partners,
            "id"=> $id
            ]);
        
    }   

}    
