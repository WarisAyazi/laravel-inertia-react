<?php

use App\Http\Controllers\DiaryController;
use App\Http\Controllers\OutputController;
use App\Http\Controllers\IncomeController;
use App\Http\Controllers\PartnerController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ShowController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})
    ->name('dashboard');
//    ->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');


    Route::resource("/project", ProjectController::class);
    Route::resource("/income", IncomeController::class);
    Route::resource("/output", OutputController::class);
    Route::resource("/partner", PartnerController::class);
    Route::resource("/diary", DiaryController::class);

    Route::get("/show-partner/{id}", [ShowController::class,'ShowPartner' ])->name('showpartner');
    Route::get("/sub-partner", [ShowController::class,'subpartner' ])->name('subpartner');
    Route::get("/create-partner/{id}", [ShowController::class,'CreatePartner' ])->name('createpartner');
    Route::get("/output-form/{id}", [ShowController::class,'OutputForm' ])->name('outputform');
    Route::get("/income-form/{id}", [ShowController::class,'IncomeForm' ])->name('incomeform');
    Route::get("/diary-project/{id}", [ShowController::class,'createDiaryForProject' ])->name('diary-project');
    Route::get("/result/{id}", [ShowController::class,'result' ])->name('result');
});


Route::get('/uikit/button', function () {
    return Inertia::render('main/uikit/button/page');
})->name('button');





require __DIR__.'/auth.php';
