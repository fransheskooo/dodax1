import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Shipping() {
    return (
        <AppLayout>
            <Head title="Shipping Information" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Shipping Information</h1>
                    <p className="text-xl text-gray-600">Fast and reliable delivery</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Options</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="border rounded-lg p-4">
                                    <h3 className="font-semibold text-gray-900">Standard Delivery</h3>
                                    <p className="text-gray-600">3-5 business days</p>
                                    <p className="text-gray-900 font-bold">Free for orders over P500</p>
                                </div>
                                <div className="border rounded-lg p-4">
                                    <h3 className="font-semibold text-gray-900">Express Delivery</h3>
                                    <p className="text-gray-600">1-2 business days</p>
                                    <p className="text-gray-900 font-bold">P99</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Areas</h2>
                            <p className="text-gray-600">We deliver to all major cities in the Philippines</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Plant Care During Shipping</h2>
                            <p className="text-gray-600">All plants are carefully packaged to ensure they arrive healthy and ready to thrive.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
