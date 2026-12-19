<?php

namespace App\Http\Controllers;

use App\Models\Activite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ActiviteController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Activite::latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'titre' => ['required', 'string', 'max:255'],
            'prix' => ['required', 'numeric', 'min:0'],
        ]);

        $activite = Activite::create($data);

        return response()->json($activite, 201);
    }

    public function storeMany(Request $request): JsonResponse
    {
        $data = $request->validate([
            'activites' => ['required', 'array', 'min:1'],
            'activites.*.titre' => ['required', 'string', 'max:255'],
            'activites.*.prix' => ['required', 'numeric', 'min:0'],
        ]);

        $creees = collect($data['activites'])
            ->map(fn (array $activite) => Activite::create($activite))
            ->values();

        return response()->json($creees, 201);
    }
}
