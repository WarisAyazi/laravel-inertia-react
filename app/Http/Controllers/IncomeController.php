<?php

namespace App\Http\Controllers;

use App\Models\Income;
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
            'who' => 'required|string',
            'which_part' => 'required|string',
            'how_much' => 'required|integer',
            'project_id' => 'required|integer',
            'type' => 'required|string',
        ]);

        $income = Income::create($request->all());
        return redirect()->route('income.show', $income->project_id);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $income = Income::where('project_id', $id)->get();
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
        return Inertia::render("Features/income/IncomeForm", [
            'income' => $income,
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
