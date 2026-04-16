import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Categories() {
    const categories = [
        { id: 1, name: 'Indoor Plants', description: 'Perfect for home and office', count: 15 },
        { id: 2, name: 'Outdoor Plants', description: 'Garden and balcony plants', count: 12 },
        { id: 3, name: 'Succulents & Cacti', description: 'Low maintenance plants', count: 8 },
        { id: 4, name: 'Custom Cases', description: 'Personalized designs', count: 6 },
        { id: 5, name: 'MagSafe Cases', description: 'Magnetic compatible', count: 4 },
    ];

    return (
        <AppLayout>
            <Head title="Shop by Category" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Shop by Category</h1>
                    <p className="text-xl text-gray-600">Find the perfect plant for your space</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <div key={category.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                                <div className="text-white text-center">
                                    <h3 className="text-2xl font-bold">{category.name}</h3>
                                    <p className="text-green-100">{category.count} products</p>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-600 mb-4">{category.description}</p>
                                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                                    Shop {category.name}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
