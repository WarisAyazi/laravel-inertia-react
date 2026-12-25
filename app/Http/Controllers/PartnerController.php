<?php

namespace App\Http\Controllers;

use App\Models\Money;
use App\Models\MoneySection;
use App\Models\Partner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PartnerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request )
    {
        $search = $request->input('search');
        $partners = Partner::query()->when(
            $search,
            function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('last', 'like',  "{$search}%")
                    ->orderBy('created_at', 'desc');
            },
            function ($query) {
                $query->latest()->limit(10);
            }
        )->get();

        return Inertia::render('Features/partner/AllPartners', [
            'partners' => $partners,
            'filters' => $request->only('search')
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {

        return Inertia::render("Features/partner/CreatePartner");

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        if($request->project_id){
            $request->validate([
                'money_af' => 'required',
                'money_us' => 'required',
                'rate' => 'required',
                'project_id'=> 'required|integer',
                'partner_id'=> 'required|integer',
            ]);
            $money = Money::create(["money_af"=>$request->money_af , "money_us"=>$request->money_us ,"rate"=>$request->rate]);
            MoneySection::create(["project_id"=>$request->project_id, "partner_id"=>$request->partner_id , "money_id"=>$money->id]);
            return redirect()->route('showpartner',$request->project_id);

        }else{
            $request->validate([
                'name'=> 'required|string',
                'last'=> 'required|string',
                'email'=> 'required|email',
                'phone'=> 'required|integer',
                'share'=> 'nullable',
            ]);

            $partner = Partner::create($request->all());
            
            return redirect()->route('partner.show',$partner->id);
        
    }
    }
       
    


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $partner = Partner::findOrFail($id);

        $incomes = DB::table('projects')
            ->join('incomes','projects.id','=','incomes.project_id')
            ->join('partners','incomes.partner_id','=','partners.id')
            ->select(["incomes.*", "projects.id as pro_id", "projects.name as pro_name" ,"projects.task as pro_task" ])
            ->where("partners.id","=", $id)      
            ->distinct(["incomes.id"])     
            ->get();

        $outputs = DB::table('projects')
            ->join('outputs','projects.id','=','outputs.project_id')
            ->join('partners','outputs.partner_id','=','partners.id')
            ->select(["outputs.*", "projects.id as pro_id", "projects.name as pro_name" ,"projects.task as pro_task"])
            ->distinct("outputs.id")    
            ->where("partners.id","=", $id)     
            ->get();

        $projectPartner = DB::table('projects')
            ->join('money_sections','money_sections.project_id','=','projects.id')
            ->join('money','money.id','=','money_sections.money_id')
            ->join('partners','money_sections.partner_id','=','partners.id')
            ->select(["money.*", "projects.id as pro_id", "projects.name as pro_name" ,"projects.task as pro_task"])
            ->distinct("money.id")    
            ->where("partners.id","=", $id)      
            ->get();
             
       
        return Inertia::render("Features/partner/Partner",[
            'partner'=>$partner,
            'projectPartner'=>$projectPartner,
            'outputs'=>$outputs,
            'incomes'=>$incomes,
        ]);
    }

    /** 
     * Show the form for editing the specified resource.i
     */
    public function edit(string $id)
    {
        $partner = DB::table("partners")
                    ->join("money_sections", 'money_sections.partner_id' , '=', "partners.id")
                    ->join('money', "money_sections.money_id", "=", "money.id")
                    ->select(["money.*", "partners.name", "partners.last", "money_sections.project_id", 'money_sections.partner_id'])
                    ->where('money.id' ,"=", $id)
                    ->where("money_sections.money_id", "=", $id)
                    ->get();

        $partners = Partner::all();
        $id = $partner[0]->project_id;

        return Inertia::render("Features/partner/PartnerForm",[
            'partner'=>$partner[0],
            'partners'=>$partners,
            'id'=>$id
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        if($request->project_id){
             $request->validate([
                'money_af' => 'required',
                'money_us' => 'required',
                'rate' => 'required',
                'partner_id'=> 'required|integer',
                'project_id'=> 'required|integer',
            ]);

            $money = Money::findOrFail($id);
            $moneySec = MoneySection::where("money_id",$money->id)
                        ->where("project_id", $request->project_id)
                        ->where("partner_id", $request->partner_id)
                        ->get();

            $money->update(["money_af"=>$request->money_af , "money_us"=>$request->money_us ,"rate"=>$request->rate]);
            $moneySec[0]->update(["project_id"=>$request->project_id, "partner_id"=>$request->partner_id , "money_id"=>$money->id]);
        
            return redirect()->route('showpartner',$request->project_id);
            
        }else{
            $request->validate([
                'name'=> 'required|string',
                'last'=> 'required|string',
                'email'=> 'required|email',
                'phone'=> 'required|integer',
                'share'=> 'required|integer',
            ]);

            $partner = Partner::findOrFail($id);
            $partner->update($request->all());
            return redirect()->route('partner.show',$partner->id);
        }
       
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
