import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Returns() {
    return (
        <AppLayout>
            <Head title="Returns & Refunds" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Returns & Refunds</h1>
                    <p className="text-xl text-gray-600">Our return policy</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">30-Day Return Policy</h2>
                            <p className="text-gray-600">Return any item within 30 days for a full refund.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Plant Health Guarantee</h2>
                            <p className="text-gray-600">All plants come with a 30-day health guarantee. If your plant arrives damaged or unhealthy, we'll replace it for free.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Return</h2>
                            <ol className="list-decimal list-inside text-gray-600 space-y-2">
                                <li>Contact our customer service</li>
                                <li>Package the item securely</li>
                                <li>Ship to our return center</li>
                                <li>Receive your refund within 5-7 business days</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
