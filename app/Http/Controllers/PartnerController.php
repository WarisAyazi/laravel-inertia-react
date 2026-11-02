<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use Illuminate\Http\Request;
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
        return Inertia::render("Features/partner/PartnerForm");

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'=> 'required|string',
            'last'=> 'required|string',
            'email'=> 'required|email',
            'phone'=> 'required|integer',
            'share'=> 'required|integer',
            'project_id'=> 'nullable|integer',
        ]);

        $partner = Partner::create($request->all());

        if ($request->has("project_id")) {
            return redirect()->route('project.show',$request->project_id);
        };
        
        return redirect()->route('partner.show',$partner->id);
    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $partner = Partner::findOrFail($id);
       
        return Inertia::render("Features/partner/Partner",[
            'partner'=>$partner,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $partner = Partner::findOrFail($id);
        $id = $partner->project_id;

        return Inertia::render("Features/partner/PartnerForm",[
            'partner'=>$partner,
            'id'=>$id
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name'=> 'required|string',
            'last'=> 'required|string',
            'email'=> 'required|email',
            'phone'=> 'required|integer',
            'share'=> 'required|integer',
        ]);

        $partner = Partner::findOrFail($id);
        $partner->update($request->all());
        
        if ($request->has("project_id")) {
            return redirect()->route('project.show',$request->project_id);
        };
        return redirect()->route('partner.show',$partner->id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
