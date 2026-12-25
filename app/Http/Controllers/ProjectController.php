<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
       $search = $request->input('search');
        $projects = Project::query()->when(
            $search,
            function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('type', 'like',  "{$search}%")
                    ->orWhere('priority', 'like',  "{$search}%")
                    ->orderBy('created_at', 'desc');
            },
            function ($query) {
                $query->latest()->limit(50);
            }
        )->get();
        return Inertia::render('Features/project/AllProjects', [
            'projects' => $projects,
            'filters' => $request->only('search')
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render("Features/project/ProjectForm");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'=> 'required|string',
            'type'=> 'required|string',
            'task'=> 'required|string',
            'priority'=> 'required|string',
            'start_date'=> 'required|date',
            'due_date'=> 'required|date',
            'duration'=> 'required|integer',
            'status'=> 'required|string',
            ]);

        $project = Project::create($request->all());
        return redirect()->route('project.show',$project->id);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $project = Project::findOrFail($id);

        $outputs = DB::table('projects')
            ->join('outputs', 'outputs.project_id', '=', 'projects.id')
            ->where('projects.id', $id)
            ->select('outputs.id as output_id' , 'outputs.money_af', 'outputs.created_at as output_date')
            ->distinct( 'output_id')
            ->get();

        $output = DB::table('projects')
            ->join('outputs', 'outputs.project_id', '=', 'projects.id')
            ->join('partners', 'partners.id' , '=', "outputs.partner_id")
            ->where('projects.id', $id)
            ->select('outputs.*', "partners.name as who")
            ->distinct( 'output_id')
            ->get();

        $incomes = DB::table('projects')
            ->join("incomes", "incomes.project_id", "=", "projects.id")        
            ->where('projects.id', $id)
            ->select("incomes.id as income_id" ,'incomes.money_af', 'incomes.created_at as income_date')
            ->distinct('income_id')
            ->get();

        $income = DB::table('projects')
            ->join("incomes", "incomes.project_id", "=", "projects.id")
            ->join('partners', 'partners.id' , '=', "incomes.partner_id")        
            ->where('projects.id', $id)
            ->select("incomes.*", "partners.name as who")
            ->distinct('income_id')
            ->get();

        return Inertia::render("Features/project/Project",['project'=>$project,
            'outputs' => $outputs,
            'output' => $output,
            'incomes' => $incomes,
            'income' => $income,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $project = Project::findOrFail($id);
        return Inertia::render("Features/project/ProjectForm",['project'=>$project]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name'=> 'required|string',
            'type'=> 'required|string',
            'task'=> 'required|string',
            'priority'=> 'required|string',
            'start_date'=> 'required|date',
            'due_date'=> 'required|date',
            'duration'=> 'required|integer',
            'status'=> 'required|string',
        ]);

        $project = Project::findOrFail($id);
        $project->update($request->all());
        return redirect()->route('project.show',$project->id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
