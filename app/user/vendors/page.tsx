'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

type Vendor = { id: string; name: string; email: string; category?: string; status?: string };

export default function VendorsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-gray-300 flex items-center justify-center text-gray-500">Loading...</div>}>
            <VendorsContent />
        </Suspense>
    );
}

function VendorsContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const category = searchParams.get('category') || 'Catering';

    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/vendors')
            .then(res => res.json())
            .then(data => setVendors(data.filter((v: Vendor) => v.category === category)))
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [category]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button
                    onClick={() => router.push('/user/dashboard')}
                    className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                >
                    Home
                </button>
                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400 transition-colors"
                >
                    LogOut
                </button>
            </div>

            {/* Category Title */}
            <div className="flex justify-center mb-8">
                <div className="px-12 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">
                    Vendor&nbsp;&nbsp;&nbsp;&nbsp;{category}
                </div>
            </div>

            {/* Vendor Cards */}
            <div className="px-8">
                {loading ? (
                    <div className="text-center py-8 text-gray-600 italic">Loading vendors...</div>
                ) : vendors.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No vendors found in this category.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {vendors.map((vendor, index) => (
                            <div key={vendor.id} className="bg-white rounded-2xl p-6 text-gray-800 flex flex-col items-center min-h-[200px] border-2 border-green-500 shadow-sm">
                                <h3 className="text-base font-semibold mb-4 border-2 border-green-500 px-5 py-1 rounded-md bg-blue-600 text-white">
                                    Vender {index + 1}
                                </h3>
                                <p className="text-sm font-semibold mb-1">Contact Details</p>
                                <p className="text-xs text-gray-500 mb-1">{vendor.name}</p>
                                <p className="text-xs text-gray-500 mb-4">{vendor.email}</p>
                                <button
                                    onClick={() => router.push(`/user/vendors/${vendor.id}`)}
                                    className="mt-auto px-5 py-1.5 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                                >
                                    Shop Item
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
