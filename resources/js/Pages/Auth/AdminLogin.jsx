import { Head, useForm, usePage } from '@inertiajs/react';

export default function AdminLogin() {
    const { errors, flash } = usePage().props;
    const { data, setData, post, processing } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <>
            <Head title="Admin Login" />
            
            <div className="min-h-screen flex">
                {/* Left Column - Dark Blue with CaseCraft Branding */}
                <div className="w-1/2 bg-blue-900 flex flex-col justify-between p-12 text-white">
                    <div>
                        {/* Logo */}
                        <div className="flex items-center mb-16">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                                <div className="w-6 h-6 bg-blue-900 rounded-full"></div>
                            </div>
                            <span className="text-2xl font-bold">CaseCraft</span>
                        </div>
                        
                        {/* Welcome Message */}
                        <div className="mb-8">
                            <h1 className="text-4xl font-bold mb-4">Welcome Back to Better Protection</h1>
                            <p className="text-lg opacity-90">
                                Sign in to manage your cart, save your favorite phone cases, and enjoy a faster checkout experience.
                            </p>
                        </div>
                    </div>
                    
                    {/* Bottom Section */}
                    <div className="bg-blue-800 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-2">Create your custom case</h3>
                        <p className="text-sm opacity-90">
                            Upload artwork, initials, or a favorite photo and preview it before checkout.
                        </p>
                    </div>
                </div>

                {/* Right Column - White Admin Login Form */}
                <div className="w-1/2 bg-white flex items-center justify-center p-12">
                    <div className="w-full max-w-md">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Admin Login</h2>

                        {flash.success && (
                            <div className="rounded-md bg-green-50 p-4 mb-6">
                                <div className="text-sm text-green-800">{flash.success}</div>
                            </div>
                        )}

                        {flash.error && (
                            <div className="rounded-md bg-red-50 p-4 mb-6">
                                <div className="text-sm text-red-800">{flash.error}</div>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter your admin email"
                                />
                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter your admin password"
                                />
                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-blue-600 hover:text-blue-700">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
                                >
                                    Sign In
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    Regular user?{' '}
                                    <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                                        Customer Login
                                    </a>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
