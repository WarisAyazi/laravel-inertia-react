<?php

namespace App\Http\Controllers;

use App\Models\Diary;
use App\Models\Partner;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiaryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');
        $diaries = Diary::query()->when(
            $search,
            function ($query, $search) {
                $query->where('id', 'like', "%{$search}%")
                    ->orWhere('which_part', 'like',  "{$search}%")
                    ->orWhere('who', 'like',  "{$search}%")
                    ->orderBy('created_at', 'desc');
            },
            function ($query) {
                $query->latest();
            }
        )->where("project_id" ,NULL)->paginate(30);
       
        return Inertia::render('Features/diary/AllDiaries', [
            'diaries' => $diaries,
            'filters' => $request->only('search')
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $partners = Partner::all();
        return Inertia::render("Features/diary/DiaryForm",[
            "partners"=> $partners
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $request->validate([
            'who' => 'required|string',
            'which_part' => 'required|string',
            'money_af' => 'required',
            'project_id' => 'nullable|integer',
            ]);
            
        $diary = Diary::create($request->all());

        if ($request->project_id){
            return redirect()->route('diary.show', $request->project_id);
        }    
        return redirect()->route('diary.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        // dd()
        $diaries = Diary::where("project_id" ,$id)->paginate(2);
        return Inertia::render('Features/diary/AllDiaries', [
            'diaries' => $diaries,
            "forProject"=>true,
            "project_id"=>$id
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $diary = Diary::findOrFail($id);
        $project_id = $diary->project_id;
        $partners = Partner::all();

        return Inertia::render("Features/diary/DiaryForm", [
            'diary' => $diary,
            "partners"=> $partners,
            "project_id"=>$project_id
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
            'money_af' => 'required',
            'project_id' => 'nullable|integer',
            ]);

        $diary = Diary::findOrFail($id);
        $diary->update($request->all());
        if ($request->project_id){
            return redirect()->route('diary.show', $request->project_id);
        } 
        return redirect()->route('diary.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $diary = Diary::findOrFail($id);
        $diary->delete();
        return redirect()->route('diary.index');
    }
}
