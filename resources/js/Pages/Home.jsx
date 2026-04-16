import { Head, Link, usePage } from '@inertiajs/react';

export default function Home() {
    const { featuredProducts, bestSellers, categories } = usePage().props;
    
    // Ensure data is always an array to prevent errors
    const products = Array.isArray(featuredProducts) ? featuredProducts : [];
    const categoryList = Array.isArray(categories) ? categories : [];

    return (
        <>
<Head title="GreenLeaf Garden Store - Premium Plants" />
            
            {/* Navigation Bar */}
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center">
                            <div className="flex items-center">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-2">
                                    <div className="w-5 h-5 bg-white rounded-full"></div>
                                </div>
<span className="text-xl font-bold text-green-600">GreenLeaf</span>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <div className="hidden md:flex space-x-8">
                            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
                            <Link href="/shop" className="text-gray-700 hover:text-blue-600 font-medium">Shop</Link>
                            <Link href="/customize" className="text-gray-700 hover:text-blue-600 font-medium">Customize</Link>
                            <Link href="/brands" className="text-gray-700 hover:text-blue-600 font-medium">Brands</Link>
                            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</Link>
                        </div>

                        {/* Right Side Actions */}
                        <div className="flex items-center space-x-4">
                            <Link href="/admin" className="text-gray-700 hover:text-blue-600 font-medium">Admin</Link>
                            <Link href="/login" className="text-gray-700 hover:text-blue-600 font-medium">User</Link>
                            <button className="text-gray-700 hover:text-blue-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </button>
                            <Link href="/cart" className="flex items-center text-gray-700 hover:text-blue-600 font-medium">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                                Cart (2)
                            </Link>
                            <Link href="/shop" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">Shop Now</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-blue-800">
                <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
<h1 className="text-5xl font-extrabold text-white mb-6">
                            Bring Nature Home
                        </h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
                            Premium plants delivered fresh to your door. Easy care, beautiful growth. 
                            Perfect for home, office, or garden.
                        </p>
                        <div className="flex justify-center space-x-4">
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-lg text-white bg-blue-700 hover:bg-blue-800 transition-colors"
                                >
                                Shop Now
                            </Link>
                            <Link
                                href="/categories"
                                className="inline-flex items-center px-8 py-3 border-2 border-white text-lg font-medium rounded-lg text-white hover:bg-white hover:text-blue-700 transition-colors"
                            >
                                Explore Categories
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Drop */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Drop</h2>
                    </div>
                    
                    <div className="bg-gray-50 rounded-2xl p-8">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <div className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                                    Limited Edition
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">Frost Air Case</h3>
                                <p className="text-xl text-gray-600 mb-6">P899</p>
                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                        </svg>
                                        <span className="text-gray-700">Shockproof corners</span>
                                    </div>
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                        </svg>
                                        <span className="text-gray-700">Matte shell</span>
                                    </div>
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                        </svg>
                                        <span className="text-gray-700">Real camera cutout</span>
                                    </div>
                                </div>
                            <Link
                                href={`/products/${featuredProducts?.[0]?.slug || 'frost-air-case'}`}
                                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                    View Product
                                </Link>
                            </div>
                            <div className="bg-white rounded-xl p-8 shadow-lg">
                                <img
                                    src="/images/frost-air-case.jpg"
                                    alt="Frost Air Case"
                                    className="w-full h-64 object-cover rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Best Seller */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Best Seller</h2>
                    </div>
                    
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="bg-gray-100 rounded-xl p-8">
                                <img
                                    src="/images/neo-frost-shield.jpg"
                                    alt="Neo Frost Shield"
                                    className="w-full h-64 object-cover rounded-lg"
                                />
                            </div>
                            <div>
                                <div className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                                    Best Seller
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">Neo Frost Shield</h3>
                                <p className="text-xl text-gray-600 mb-6">P1,299</p>
                                <p className="text-gray-700 mb-8">
                                    Advanced protection with premium materials and sleek design. 
                                    Our most popular case for ultimate device safety.
                                </p>
                                <Link
                                    href={`/products/${bestSellers?.[0]?.slug || 'neo-frost-shield'}`}
                                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    View Product
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Phone Cases */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
<h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Plants</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Crystal Shield */}
                        <div className="bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="bg-gray-100 rounded-lg p-4 mb-4">
                                <img
                                    src="/images/crystal-shield.jpg"
                                    alt="Crystal Shield"
                                    className="w-full h-40 object-cover rounded"
                                />
                            </div>
                            <div className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded inline-block mb-2">
                                Clear Case
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Crystal Shield</h3>
                            <p className="text-lg font-bold text-gray-900 mb-4">P699</p>
                            <Link
                                href="/shop/crystal-shield"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                            >
                                View
                            </Link>
                        </div>

                        {/* Titan Grip */}
                        <div className="bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="bg-gray-100 rounded-lg p-4 mb-4">
                                <img
                                    src="/images/titan-grip.jpg"
                                    alt="Titan Grip"
                                    className="w-full h-40 object-cover rounded"
                                />
                            </div>
                            <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded inline-block mb-2">
                                Rugged
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Titan Grip</h3>
                            <p className="text-lg font-bold text-gray-900 mb-4">P1,099</p>
                            <Link
                                href="/shop/titan-grip"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                            >
                                View
                            </Link>
                        </div>

                        {/* Aura Pattern */}
                        <div className="bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="bg-gray-100 rounded-lg p-4 mb-4">
                                <img
                                    src="/images/aura-pattern.jpg"
                                    alt="Aura Pattern"
                                    className="w-full h-40 object-cover rounded"
                                />
                            </div>
                            <div className="bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded inline-block mb-2">
                                Designer
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Aura Pattern</h3>
                            <p className="text-lg font-bold text-gray-900 mb-4">P949</p>
                            <Link
                                href="/shop/aura-pattern"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                            >
                                View
                            </Link>
                        </div>

                        {/* Print Your Style */}
                        <div className="bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="bg-gray-100 rounded-lg p-4 mb-4">
                                <img
                                    src="/images/print-your-style.jpg"
                                    alt="Print Your Style"
                                    className="w-full h-40 object-cover rounded"
                                />
                            </div>
                            <div className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded inline-block mb-2">
                                Custom
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Print Your Style</h3>
                            <p className="text-lg font-bold text-gray-900 mb-4">P1,249</p>
                            <Link
                                href="/shop/print-your-style"
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                            >
                                View
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Highlights */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
<h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 4 10 4s8.268 1.943 9.542 6c-1.274 4.057-5.064 6-9.542 6S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Clear Cases</h3>
                            <p className="text-sm text-gray-600 mb-4">Minimal transparency</p>
                            <Link href="/shop?category=clear" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                                Shop Now
                            </Link>
                        </div>

                        <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Rugged Cases</h3>
                            <p className="text-sm text-gray-600 mb-4">Maximum defense</p>
                            <Link href="/shop?category=rugged" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                                Shop Now
                            </Link>
                        </div>

                        <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Designer Cases</h3>
                            <p className="text-sm text-gray-600 mb-4">Bold patterns</p>
                            <Link href="/shop?category=designer" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                                Shop Now
                            </Link>
                        </div>

                        <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Custom Cases</h3>
                            <p className="text-sm text-gray-600 mb-4">Made for you</p>
                            <Link href="/customize" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
