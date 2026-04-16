<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
$categories = [
            [
                'name' => 'Indoor Plants',
                'slug' => 'indoor-plants',
                'description' => 'Perfect for home and office environments with low to moderate light.',
                'is_active' => true,
            ],
            [
                'name' => 'Outdoor Plants',
                'slug' => 'outdoor-plants',
                'description' => 'Hardy plants suitable for gardens, patios, and outdoor spaces.',
                'is_active' => true,
            ],
            [
                'name' => 'Succulents & Cacti',
                'slug' => 'succulents-cacti',
                'description' => 'Low-maintenance, drought-tolerant plants perfect for beginners.',
                'is_active' => true,
            ],
            [
                'name' => 'Flowering Plants',
                'slug' => 'flowering-plants',
                'description' => 'Beautiful blooming plants that add color and fragrance to your space.',
                'is_active' => true,
            ],
            [
                'name' => 'Rare & Exotic',
                'slug' => 'rare-exotic',
                'description' => 'Unique and premium plants for collectors and enthusiasts.',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            \App\Models\Category::create($category);
        }
    }
}
