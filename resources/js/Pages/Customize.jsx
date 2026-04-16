import { Head } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Customize() {
    return (
        <AppLayout>
            <Head title="Customize Your Case" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
                        Create Your Custom Case
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Design your unique phone case with photos, text, and custom colors
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customization Options</h2>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload Your Image
                                    </label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                        <p className="mt-2 text-sm text-gray-600">
                                            Click to upload or drag and drop
                                        </p>
                                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Add Custom Text
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter your text"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Background Color
                                    </label>
                                    <div className="flex space-x-2">
                                        {['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'].map((color) => (
                                            <button
                                                key={color}
                                                className={`w-8 h-8 rounded-full ${color} border-2 border-gray-300 hover:border-gray-400`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Preview</h2>
                            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-48 h-96 bg-white rounded-lg shadow-md mx-auto mb-4 flex items-center justify-center">
                                        <span className="text-gray-400">Your Design Here</span>
                                    </div>
                                    <p className="text-sm text-gray-600">Preview of your custom case</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            Add to Cart - ₱999
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
