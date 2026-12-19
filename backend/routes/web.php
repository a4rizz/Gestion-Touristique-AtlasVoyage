<?php

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Route;



Route::get('/', function (): JsonResponse {
    return response()->json([
        'name' => 'AtlasVoyage API',
        'status' => 'ok',
        'message' => 'The React frontend runs on http://localhost:3000',
    ]);
});
