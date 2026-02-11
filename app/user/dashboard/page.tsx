'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

export default function UserDashboard() {
    const router = useRouter();
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const handleCategorySelect = (category: string) => {
        setShowDropdown(false);
        router.push(`/user/vendors?category=${encodeURIComponent(category)}`);
    };

    return (
        <div className="min-h-screen bg-gray-300 flex items-center justify-center p-6">
            <div className="bg-gray-400/50 rounded-xl w-full max-w-4xl p-10">
                {/* Welcome Banner */}
                <div className="bg-blue-600 text-white text-center py-3 rounded-md mb-12">
                    <h1 className="text-lg font-semibold tracking-wide">WELCOME USER</h1>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between gap-6 px-4 mb-14">
                    {/* Vendor Button with Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            className="px-10 py-3 bg-blue-600 text-white rounded-md text-base font-semibold hover:bg-blue-700 transition-colors"
                        >
                            Vendor
                        </button>
                        {showDropdown && (
                            <div className="absolute top-full left-0 mt-2 bg-blue-100 rounded-lg shadow-lg border border-blue-300 z-10 min-w-[160px]">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => handleCategorySelect(cat)}
                                        className="block w-full text-left px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-blue-200 transition-colors first:rounded-t-lg last:rounded-b-lg"
                                    >
                                        * {cat}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => router.push('/user/cart')}
                        className="px-10 py-3 bg-blue-600 text-white rounded-md text-base font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Cart
                    </button>

                    <button
                        onClick={() => router.push('/user/guests')}
                        className="px-10 py-3 bg-blue-600 text-white rounded-md text-base font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Guest List
                    </button>

                    <button
                        onClick={() => router.push('/user/orders')}
                        className="px-10 py-3 bg-blue-600 text-white rounded-md text-base font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Order Status
                    </button>
                </div>

                {/* LogOut */}
                <div className="flex justify-center">
                    <button
                        onClick={handleLogout}
                        className="px-10 py-3 bg-blue-600 text-white rounded-md text-base font-semibold hover:bg-blue-700 transition-colors"
                    >
                        LogOut
                    </button>
                </div>
            </div>
        </div>
    );
}
