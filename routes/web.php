<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminController;

// Home page route
Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/test', function() {
    return inertia('Test', ['test' => 'working']);
});

// Create a minimal test route without any data
Route::get('/minimal', function() {
    return inertia('Test', []);
});

// Simple test route without Inertia
Route::get('/simple', function() {
    return response()->json(['test' => 'working']);
});

Route::get('/shop', [ProductController::class, 'shop'])->name('shop');

// Static pages
Route::get('/customize', function() {
    return inertia('Customize', []);
})->name('customize');

Route::get('/contact', function() {
    return inertia('Contact', []);
})->name('contact');

Route::get('/categories', function() {
    return inertia('Categories', []);
})->name('categories');

Route::get('/brands', function() {
    return inertia('Brands', []);
})->name('brands');

// Support pages
Route::get('/shipping', function() {
    return inertia('Shipping', []);
})->name('shipping');

Route::get('/returns', function() {
    return inertia('Returns', []);
})->name('returns');

Route::get('/warranty', function() {
    return inertia('Warranty', []);
})->name('warranty');

Route::get('/privacy', function() {
    return inertia('Privacy', []);
})->name('privacy');

Route::get('/terms', function() {
    return inertia('Terms', []);
})->name('terms');

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register']);
Route::get('/admin/login', [AuthController::class, 'showAdminLogin'])->name('admin.login');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::prefix('products')->name('products.')->group(function () {
    Route::get('/', [ProductController::class, 'index'])->name('index');
    Route::get('/{product}', [ProductController::class, 'show'])->name('show');
});

Route::prefix('cart')->name('cart.')->group(function () {
    Route::get('/', [CartController::class, 'index'])->name('index');
    Route::post('/add', [CartController::class, 'add'])->name('add');
    Route::put('/{cartItem}', [CartController::class, 'update'])->name('update');
    Route::delete('/{cartItem}', [CartController::class, 'remove'])->name('remove');
    Route::delete('/', [CartController::class, 'clear'])->name('clear');
    Route::get('/count', [CartController::class, 'getCartCount'])->name('count');
});

Route::prefix('checkout')->name('checkout.')->group(function () {
    Route::get('/', [OrderController::class, 'create'])->name('create');
    Route::post('/', [OrderController::class, 'store'])->name('store');
});

Route::prefix('orders')->name('orders.')->group(function () {
    Route::get('/confirmation/{order}', [OrderController::class, 'confirmation'])->name('confirmation');
    Route::get('/my-orders', [OrderController::class, 'userOrders'])->name('user.orders');
});

Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');

    Route::prefix('products')->name('products.')->group(function () {
        Route::get('/', [AdminController::class, 'productsIndex'])->name('index');
        Route::get('/create', [ProductController::class, 'create'])->name('create');
        Route::post('/', [ProductController::class, 'store'])->name('store');
        Route::get('/{product}/edit', [ProductController::class, 'edit'])->name('edit');
        Route::put('/{product}', [ProductController::class, 'update'])->name('update');
        Route::delete('/{product}', [ProductController::class, 'destroy'])->name('destroy');
        Route::patch('/{product}/toggle-status', [ProductController::class, 'toggleStatus'])->name('toggle-status');
    });

    Route::prefix('orders')->name('orders.')->group(function () {
        Route::get('/', [AdminController::class, 'ordersIndex'])->name('index');
        Route::get('/{order}', [AdminController::class, 'orderShow'])->name('show');
        Route::patch('/{order}/status', [AdminController::class, 'updateOrderStatus'])->name('update-status');
    });

    Route::prefix('customers')->name('customers.')->group(function () {
        Route::get('/', [AdminController::class, 'customersIndex'])->name('index');
        Route::get('/{user}', [AdminController::class, 'customerShow'])->name('show');
    });

    Route::prefix('inventory')->name('inventory.')->group(function () {
        Route::get('/', [AdminController::class, 'inventoryIndex'])->name('index');
        Route::put('/{inventory}', [AdminController::class, 'updateInventory'])->name('update');
    });

    Route::get('/reports', [AdminController::class, 'reports'])->name('reports');
});