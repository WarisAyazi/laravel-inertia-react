<?php

namespace App\Http\Controllers;

use App\Models\Income;
use App\Models\Partner;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IncomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render("Features/income/IncomeForm");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'partner_id' => 'required|integer',
            'which_part' => 'required|string',
            'money_af' => 'required',
            'money_us' => 'required',
            'rate' => 'required',
            'project_id' => 'required|integer',
            ]);
            
        $income = Income::create($request->all());
        return redirect()->route('income.show', $income->project_id);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $income = DB::table("incomes")
                    ->join('partners', 'partners.id' , '=', "incomes.partner_id")
                    ->select(["incomes.*", "partners.name as who"])
                    ->where("incomes.project_id", "=", $id)
                    ->get();
        $project = Project::findOrFail($id);
        return Inertia::render("Features/income/Main", [
            'income' => $income,
            'project' => $project,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $income = Income::findOrFail($id);
        $partners = Partner::all();

        return Inertia::render("Features/income/IncomeForm", [
            'income' => $income,
            'partners'=> $partners
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'partner_id' => 'required|integer',
            'which_part' => 'required|string',
            'money_af' => 'required',
            'money_us' => 'required',
            'rate' => 'required',            
            'project_id' => 'required|integer',
        ]);

        $income = Income::findOrFail($id);
        $income->update($request->all());
        return redirect()->route('income.show', $income->project_id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $income = Income::findOrFail($id);
        $projectId = $income->project_id;
        $income->delete();
        return redirect()->route('income.show', $projectId);
    }
}
