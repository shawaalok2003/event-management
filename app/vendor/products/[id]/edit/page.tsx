'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: 'Event',
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch('/api/products');
                const products = await res.json();
                const product = products.find((p: any) => p.id === productId);
                if (product) {
                    setFormData({
                        name: product.name,
                        description: product.description,
                        price: product.price.toString(),
                        quantity: product.quantity.toString(),
                        category: product.category,
                    });
                } else {
                    setError('Product not found');
                }
            } catch {
                setError('Failed to load product');
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [productId]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setError('');
        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    quantity: parseInt(formData.quantity, 10),
                }),
            });
            if (res.ok) {
                router.push('/vendor/dashboard');
                router.refresh();
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to update product');
            }
        } catch {
            setError('An error occurred');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-300 flex items-center justify-center">
                <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button
                    onClick={() => router.push('/vendor/dashboard')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    Home
                </button>
                <div className="px-8 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold border-2 border-green-500">
                    Edit Product
                </div>
                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    LogOut
                </button>
            </div>

            {/* Edit Form */}
            <div className="max-w-lg mx-auto mt-8">
                <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 space-y-5 border-2 border-green-500 shadow-sm">
                    {error && (
                        <p className="text-red-600 text-sm font-semibold">{error}</p>
                    )}
                    <div>
                        <label className="block text-gray-800 text-sm font-semibold mb-1">Product Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="w-full px-4 py-3 rounded-md bg-white text-gray-800 font-semibold border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-800 text-sm font-semibold mb-1">Product Price</label>
                        <input
                            type="number"
                            step="0.01"
                            value={formData.price}
                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                            required
                            className="w-full px-4 py-3 rounded-md bg-white text-gray-800 font-semibold border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-800 text-sm font-semibold mb-1">Quantity</label>
                        <input
                            type="number"
                            value={formData.quantity}
                            onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                            required
                            className="w-full px-4 py-3 rounded-md bg-white text-gray-800 font-semibold border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="px-8 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
}
