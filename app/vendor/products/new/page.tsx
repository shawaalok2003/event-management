'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewProductPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push('/vendor/products');
                router.refresh();
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to create product');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button onClick={() => router.push('/vendor/dashboard')} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors">Home</button>
                <button onClick={() => router.push('/vendor/products')} className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500">Your Items</button>
                <button onClick={handleLogout} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400 transition-colors">LogOut</button>
            </div>

            {/* Title */}
            <div className="flex justify-center mb-6">
                <div className="px-12 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">Add New Item</div>
            </div>

            {/* Form */}
            <div className="px-8 max-w-lg mx-auto">
                <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 space-y-5 border-2 border-green-500 shadow-sm">
                    {error && (
                        <div className="rounded-md bg-red-100 border border-red-300 p-3 text-sm text-red-700 text-center">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="text-gray-800 text-sm font-semibold">Product / Event Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Fiber Optic Splicing Workshop"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="w-full mt-1 px-4 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>

                    <div>
                        <label className="text-gray-800 text-sm font-semibold">Description</label>
                        <textarea
                            placeholder="Describe your product or event..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full mt-1 px-4 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 min-h-[100px]"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-gray-800 text-sm font-semibold">Price (₹)</label>
                            <input
                                type="number"
                                step="0.01"
                                placeholder="29.99"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                required
                                className="w-full mt-1 px-4 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            />
                        </div>
                        <div>
                            <label className="text-gray-800 text-sm font-semibold">Quantity</label>
                            <input
                                type="number"
                                placeholder="100"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                required
                                className="w-full mt-1 px-4 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-gray-800 text-sm font-semibold">Category</label>
                        <input
                            type="text"
                            placeholder="e.g. Workshop, Hardware, Software"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                            className="w-full mt-1 px-4 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>

                    <div className="flex justify-center pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-10 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors disabled:opacity-50"
                        >
                            {isLoading ? 'Saving...' : 'Save Item'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
