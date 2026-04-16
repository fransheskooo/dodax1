<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            'auth' => [
                'user' => $request->user(),
            ],
            'cartCount' => function () use ($request) {
                if ($request->user()) {
                    return \App\Models\Cart::where('user_id', $request->user()->id)
                        ->with('items')
                        ->first()
                        ?->items()
                        ->sum('quantity') ?? 0;
                }
                return 0;
            },
        ];
    }
}