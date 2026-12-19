<?php

use App\Http\Controllers\ActiviteController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Starter slice (about 25%). React calls these JSON routes:
|   GET  /api/me           - return the connected user, or null
|   POST /api/register     - create a user and log them in
|   POST /api/login        - check email and password, then open a session
|   POST /api/logout       - close the session
|   GET  /api/activites    - list activities (only for a connected user)
|   POST /api/activites    - create one activity (only for a connected user)
|   POST /api/activites/lot - create several activities at once (only for a connected user)
|
*/

Route::get('/ping', function (): JsonResponse {
    return response()->json([
        'status' => 'ok',
        'message' => 'Laravel API is ready',
    ]);
})->name('api.ping');

Route::get('/me', [AuthController::class, 'me']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']);

Route::middleware('auth')->group(function () {
    Route::get('/activites', [ActiviteController::class, 'index']);
    Route::post('/activites', [ActiviteController::class, 'store']);
    Route::post('/activites/lot', [ActiviteController::class, 'storeMany']);
});
