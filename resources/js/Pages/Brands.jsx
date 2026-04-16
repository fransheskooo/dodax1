import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Brands() {
    const brands = [
        { name: 'GreenLeaf', description: 'Premium quality plants', count: 25 },
        { name: 'CaseCraft', description: 'Durable phone cases', count: 18 },
        { name: 'NaturePlus', description: 'Organic and sustainable', count: 12 },
    ];

    return (
        <AppLayout>
            <Head title="Shop by Brand" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Shop by Brand</h1>
                    <p className="text-xl text-gray-600">Quality products from trusted brands</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {brands.map((brand, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-2xl font-bold text-gray-600">{brand.name.charAt(0)}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{brand.name}</h3>
                            <p className="text-gray-600 mb-4">{brand.description}</p>
                            <p className="text-sm text-gray-500 mb-4">{brand.count} products</p>
                            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
                                Shop {brand.name}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
