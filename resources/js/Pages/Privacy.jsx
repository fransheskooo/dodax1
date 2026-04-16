import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Privacy() {
    return (
        <AppLayout>
            <Head title="Privacy Policy" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Privacy Policy</h1>
                    <p className="text-xl text-gray-600">Your privacy matters to us</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                            <p className="text-gray-600">We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                            <p className="text-gray-600">We use your information to provide, maintain, and improve our services, process transactions, and communicate with you.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
                            <p className="text-gray-600">We implement appropriate security measures to protect your personal information against unauthorized access.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
