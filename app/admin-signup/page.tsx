'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminSignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        adminKey: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.password || !formData.adminKey) {
            setError('All fields are mandatory');
            return;
        }

        if (formData.adminKey !== 'ACXIOM-ADMIN-2024') {
            setError('Invalid Admin Key');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: 'admin',
                }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/admin/dashboard');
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
                    <div className="w-full bg-red-100 border-2 border-red-400 rounded-md py-3 text-center">
                        <h1 className="text-xl font-semibold text-gray-800">Admin Registration</h1>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 rounded-md bg-red-100 border border-red-300 p-3 text-sm text-red-700 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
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
                            placeholder="Admin"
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
                            placeholder="Admin"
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
                            placeholder="Admin"
                            className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Admin Key Field */}
                    <div className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                            <span className="inline-block w-full bg-red-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                Admin Key
                            </span>
                        </div>
                        <input
                            type="password"
                            value={formData.adminKey}
                            onChange={(e) => setFormData({ ...formData, adminKey: e.target.value })}
                            placeholder="Enter admin secret key"
                            className="flex-1 h-10 rounded-md border-2 border-red-300 bg-red-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-red-500"
                            required
                        />
                    </div>

                    {/* Admin Key Hint */}
                    <div className="text-xs text-gray-500 px-4 bg-gray-100 py-2 rounded border border-gray-300 text-center">
                        <span className="font-semibold text-red-600">Admin Key:</span> ACXIOM-ADMIN-2024
                    </div>

                    {/* Sign Up Button */}
                    <div className="flex justify-center pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-10 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md shadow-sm transition-colors text-sm disabled:opacity-50"
                        >
                            {isLoading ? 'Creating Admin...' : 'Create Admin Account'}
                        </button>
                    </div>
                </form>

                {/* Back links */}
                <div className="flex justify-center gap-4 mt-6">
                    <Link href="/login" className="text-sm font-semibold text-blue-600 hover:text-blue-500 underline">
                        Log in
                    </Link>
                    <span className="text-gray-400">|</span>
                    <Link href="/signup" className="text-sm font-semibold text-blue-600 hover:text-blue-500 underline">
                        User / Vendor Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}
