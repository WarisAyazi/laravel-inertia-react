<?php

namespace App\Http\Controllers;

use App\Models\Output;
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
            'who' => 'required|string',
            'which_part' => 'required|string',
            'how_much' => 'required|integer',
            'project_id' => 'required|integer',
            'type' => 'required|string',
        ]);

        $output = Output::create($request->all());
        return redirect()->route('output.show', $output->project_id);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $output = Output::where('project_id', $id)->get();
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
        return Inertia::render("Features/output/OutputForm", [
            'output' => $output,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
         $request->validate([
            'who' => 'required|string',
            'which_part' => 'required|string',
            'how_much' => 'required|integer',
            'project_id' => 'required|integer',
            'type' => 'required|string',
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
