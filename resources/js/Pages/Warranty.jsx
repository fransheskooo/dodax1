import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Warranty() {
    return (
        <AppLayout>
            <Head title="Warranty Information" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Warranty Information</h1>
                    <p className="text-xl text-gray-600">Quality you can trust</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Plant Warranty</h2>
                            <p className="text-gray-600">All plants come with a 30-day health guarantee. If your plant doesn't thrive, we'll help you fix it or replace it.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Case Warranty</h2>
                            <p className="text-gray-600">Phone cases come with a 1-year warranty against manufacturing defects.</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">What's Covered</h2>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Manufacturing defects</li>
                                <li>Plant health issues</li>
                                <li>Premature wear and tear</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
