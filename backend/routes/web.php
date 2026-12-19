<?php

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Laravel is only the backend of AtlasVoyage now.
| There are no Blade pages. The React frontend calls the JSON API routes
| in routes/api.php. This root route only confirms that the API is running.
|
*/

Route::get('/', function (): JsonResponse {
    return response()->json([
        'name' => 'AtlasVoyage API',
        'status' => 'ok',
        'message' => 'The React frontend runs on http://localhost:3000',
    ]);
});
