<?php

namespace App\Http\Controllers;

use App\Models\Output;
use App\Models\Partner;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OutputController extends Controller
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

        $output = Output::create($request->all());
        return redirect()->route('output.show', $output->project_id);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $output = DB::table("outputs")
                    ->join('partners', 'partners.id' , '=', "outputs.partner_id")
                    ->select(["outputs.*", "partners.name as who"])
                    ->where("outputs.project_id", "=", $id)
                    ->get();        
        $project = Project::findOrFail($id);
        
        return Inertia::render("Features/output/Main", [
            'output' => $output,
            'project' => $project,
            'id'=>$id
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $output = Output::findOrFail($id);
        $partners = Partner::all();

        return Inertia::render("Features/output/OutputForm", [
            'output' => $output,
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

        $output = Output::findOrFail($id);
        $output->update($request->all());
        return redirect()->route('output.show', $output->project_id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
          $output = Output::findOrFail($id);
        $projectId = $output->project_id;
        $output->delete();
        return redirect()->route('output.show', $projectId);
    }
}
