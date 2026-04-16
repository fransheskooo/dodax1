import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Terms() {
    return (
        <AppLayout>
            <Head title="Terms of Service" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Terms of Service</h1>
                    <p className="text-xl text-gray-600">Terms and conditions</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Use of Service</h2>
                            <p className="text-gray-600">By using our website and services, you agree to these terms and conditions.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Information</h2>
                            <p className="text-gray-600">We strive to be as accurate as possible in the descriptions of our products. However, we do not warrant that product descriptions or other content are accurate, complete, reliable, current, or error-free.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Acceptance</h2>
                            <p className="text-gray-600">We reserve the right to refuse or cancel any order for any reason at any time.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Returns and Refunds</h2>
                            <p className="text-gray-600">Please refer to our Returns & Refunds policy for detailed information.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
