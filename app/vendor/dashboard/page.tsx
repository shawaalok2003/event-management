'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function VendorDashboard() {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-gray-300 flex items-center justify-center p-6">
            <div className="bg-blue-600 rounded-xl w-full max-w-3xl p-10">
                {/* Welcome Banner */}
                <div className="bg-gray-300 rounded-md py-5 px-8 text-center mb-10">
                    <p className="text-gray-800 text-lg font-semibold">Welcome</p>
                    <p className="text-gray-800 text-lg font-semibold">Vendor</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <button
                        onClick={() => router.push('/vendor/products')}
                        className="px-8 py-3 bg-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-gray-400 transition-colors shadow-sm"
                    >
                        Your Item
                    </button>
                    <button
                        onClick={() => router.push('/vendor/products/new')}
                        className="px-8 py-3 bg-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-gray-400 transition-colors shadow-sm"
                    >
                        Add New Item
                    </button>
                    <button
                        onClick={() => router.push('/vendor/orders')}
                        className="px-8 py-3 bg-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-gray-400 transition-colors shadow-sm"
                    >
                        Transaction
                    </button>
                    <button
                        onClick={() => router.push('/vendor/requests')}
                        className="px-8 py-3 bg-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-gray-400 transition-colors shadow-sm"
                    >
                        Request Item
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-8 py-3 bg-gray-300 rounded-md text-sm font-semibold text-gray-800 hover:bg-red-200 transition-colors shadow-sm"
                    >
                        LogOut
                    </button>
                </div>
            </div>
        </div>
    );
}
