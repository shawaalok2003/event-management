'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError('All fields are mandatory');
            return;
        }
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push(`/${data.user.role}/dashboard`);
                router.refresh();
            } else {
                setError(data.error || 'Login failed');
            }
        } catch {
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setEmail('');
        setPassword('');
        setError('');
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

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* User Id Field */}
                    <div className="flex items-center gap-4">
                        <div className="w-32 shrink-0">
                            <span className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-md text-sm font-semibold">
                                User Id
                            </span>
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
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
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="flex-1 h-10 rounded-md border-2 border-blue-300 bg-blue-50 px-4 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-center gap-6 pt-4">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-8 py-2.5 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-md border border-gray-400 shadow-sm transition-colors text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-8 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-md border border-gray-400 shadow-sm transition-colors text-sm disabled:opacity-50"
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </div>
                </form>

                {/* Sign up links */}
                <div className="text-center text-sm text-gray-600 mt-6 space-y-2">
                    <p>
                        Don&apos;t have an account?{' '}
                        <Link href="/signup" className="font-semibold text-blue-600 hover:text-blue-500 underline">
                            Sign up
                        </Link>
                    </p>
                    <p>
                        <Link href="/admin-signup" className="font-semibold text-red-600 hover:text-red-500 underline">
                            Admin Sign up
                        </Link>
                    </p>
                </div>

                {/* Demo credentials */}
                <div className="text-xs text-gray-500 mt-4 px-4 bg-gray-100 py-3 rounded border border-gray-300 space-y-1">
                    <p className="font-bold text-gray-700 text-center mb-1">Demo Credentials</p>
                    <p><span className="font-semibold text-blue-700">Admin:</span> admin@acxiom.com / admin123</p>
                    <p><span className="font-semibold text-green-700">Vendor:</span> vendor@acxiom.com / vendor123</p>
                    <p><span className="font-semibold text-purple-700">User:</span> user@acxiom.com / user123</p>
                </div>
            </div>
        </div>
    );
}
