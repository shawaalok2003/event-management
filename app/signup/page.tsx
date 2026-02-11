'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const VENDOR_CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

export default function SignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'vendor' as 'user' | 'vendor',
        category: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all mandatory fields
        if (!formData.name || !formData.email || !formData.password) {
            setError('All fields are mandatory');
            return;
        }
        if (formData.role === 'vendor' && !formData.category) {
            setError('Please select a category');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                const targetPath = formData.role === 'user' ? '/user/dashboard' : `/vendor/dashboard`;
                router.push(targetPath);
                router.refresh();
            } else {
                setError(data.error || 'Signup failed');
            }
        } catch {
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-300 px-4">
            <div className="w-full max-w-xl bg-gray-200 rounded-lg shadow-lg p-10">
                {/* Title */}
                <div className="mb-10">
                    <div className="w-full bg-blue-100 border-2 border-blue-400 rounded-md py-3 text-center">
                        <h1 className="text-xl font-semibold text-gray-800">Event Management System</h1>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 rounded-md bg-red-100 border border-red-300 p-3 text-sm text-red-700 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Role Selection - subtle toggle */}
                    <div className="flex items-center justify-center gap-4 mb-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="role"
                                value="user"
                                checked={formData.role === 'user'}
                                onChange={() => setFormData({ ...formData, role: 'user', category: '' })}
                                className="accent-blue-600"
                            />
                            <span className="text-sm font-semibold text-gray-700">User</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="role"
                                value="vendor"
                                checked={formData.role === 'vendor'}
                                onChange={() => setFormData({ ...formData, role: 'vendor' })}
                                className="accent-blue-600"
                            />
                            <span className="text-sm font-semibold text-gray-700">Vendor</span>
                        </label>
                    </div>

                    {/* Name Field */}
                    <div className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                            <span className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                Name
                            </span>
                        </div>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder={formData.role === 'vendor' ? 'Vendor' : 'User'}
                            className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Email Field */}
                    <div className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                            <span className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                Email
                            </span>
                        </div>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder={formData.role === 'vendor' ? 'Vendor' : 'User'}
                            className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                            <span className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                Password
                            </span>
                        </div>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder={formData.role === 'vendor' ? 'Vendor' : 'User'}
                            className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Category Dropdown - shown for vendors */}
                    {formData.role === 'vendor' && (
                        <div className="flex items-center gap-4">
                            <div className="w-32 shrink-0">
                                <span className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                    Category
                                </span>
                            </div>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
                                required
                            >
                                <option value="">Drop Down</option>
                                {VENDOR_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Sign Up Button */}
                    <div className="flex justify-center pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-10 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md shadow-sm transition-colors text-sm disabled:opacity-50"
                        >
                            {isLoading ? 'Signing up...' : 'Sign Up'}
                        </button>
                    </div>
                </form>

                {/* Login link */}
                <div className="text-center text-sm text-gray-600 mt-6 space-y-2">
                    <p>
                        Already have an account?{' '}
                        <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-500 underline">
                            Log in
                        </Link>
                    </p>
                    <p>
                        <Link href="/admin-signup" className="font-semibold text-red-600 hover:text-red-500 underline">
                            Admin Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
