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
        $subPartners = DB::table("partners")
            ->join("money_sections", "money_sections.partner_id", "=", "partners.id")
            ->join("projects", "projects.id", "=", "money_sections.project_id")
            ->join("money", "money.id", "=", "money_sections.money_id")
            ->select('money.*',"partners.name", 'partners.last',"projects.id as project_id", "partners.id as partId" )
            ->where("projects.id", $id)
            ->get();

        $mainPartners = Partner::select("partners.*")->where('share',"!=", null)->get();
        
        return Inertia::render("Features/project/ProjectPartner", [
            "mainPartners"=> $mainPartners,
            "subPartners"=> $subPartners,
            "projectId"=>$id
        ]);
    }

    public function CreatePartner(string $id){
        $partners = Partner::all();
            return Inertia::render("Features/partner/PartnerForm",[
                "project_id"=> $id,
                "partners"=> $partners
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

      public function createDiaryForProject(string $id)
    {
        $partners = Partner::all();
        return Inertia::render("Features/diary/DiaryForm",[
            "partners"=> $partners,
            'project_id'=>$id
        ]);

    }

    public function subpartner(){
        $sub= true;
        return Inertia::render("Features/partner/CreatePartner",[
            "sub"=> $sub
        ]);
    }

    public function result(string $id)
    {
        $project = DB::table('projects')->where('id', $id)->first();

        $incomes = DB::table('incomes')->where('project_id', $id)->get();
        $outputs = DB::table('outputs')->where('project_id', $id)->get();
        $mainPartners = Partner::where("share", "!=", null)->get();

        $subPartners = DB::table('money_sections')
            ->join('partners', 'partners.id', '=', 'money_sections.partner_id')
            ->join('money', 'money.id', '=', 'money_sections.money_id')
            ->where('money_sections.project_id', $id)
            ->select('partners.id', 'partners.name', 'partners.last', 'partners.share', 'money.money_af', 'money.money_us')
            ->get();

        return Inertia::render('Features/result/Main', [
            'project' => $project,
            'incomes' => $incomes,
            'outputs' => $outputs,
            'subPartners' => $subPartners,
            'mainPartners' => $mainPartners,
        ]);
    }

}   



// i wanna to create me ui with one input when i write the the number in to it it shouuld compure with the incomes, outputs and with partners.
// compure with partner should be depent on share, the input divided in 50% tow parts the first part should share with partners they have share and the second 
// should give the parnter that take the money and on its parcentage
