<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;

class HomeController extends Controller
{
    public function index()
    {
        $featuredProducts = Product::where('is_featured', true)->take(4)->get();
        $bestSellers = Product::where('is_best_seller', true)->take(2)->get();
        $categories = Category::where('is_active', true)->get();

        return inertia('Home', [
            'featuredProducts' => $featuredProducts,
            'bestSellers' => $bestSellers,
            'categories' => $categories,
        ]);
    }
}