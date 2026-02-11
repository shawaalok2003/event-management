'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/lib/types';

export default function VendorProductsPage() {
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/products/vendor')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(() => console.error('Failed to fetch products'))
            .finally(() => setIsLoading(false));
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (res.ok) setProducts(products.filter(p => p.id !== id));
            else alert('Failed to delete product');
        } catch {
            alert('An error occurred');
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
                <button onClick={() => router.push('/vendor/products/new')} className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500">+ Add New Item</button>
                <button onClick={handleLogout} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400 transition-colors">LogOut</button>
            </div>

            {/* Title */}
            <div className="flex justify-center mb-6">
                <div className="px-12 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">Your Items</div>
            </div>

            {/* Table */}
            <div className="px-8">
                {/* Header */}
                <div className="grid grid-cols-6 gap-3 mb-3">
                    {['Name', 'Category', 'Price', 'Stock', 'Status', 'Action'].map(h => (
                        <div key={h} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold text-center border-2 border-green-500">
                            {h}
                        </div>
                    ))}
                </div>

                {/* Rows */}
                {isLoading ? (
                    <div className="text-center py-8 text-gray-600 italic">Loading products...</div>
                ) : products.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No products yet. Add your first item!</div>
                ) : (
                    <div className="space-y-3">
                        {products.map(product => (
                            <div key={product.id} className="grid grid-cols-6 gap-3 items-center">
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center truncate border border-gray-200">
                                    {product.name}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center border border-gray-200">
                                    {product.category}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center font-semibold border border-gray-200">
                                    ₹{product.price}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center border border-gray-200">
                                    {product.quantity} units
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center capitalize border border-gray-200">
                                    {product.status}
                                </div>
                                <div className="flex justify-center gap-2">
                                    <button
                                        onClick={() => router.push(`/vendor/products/${product.id}/edit`)}
                                        className="px-3 py-2 bg-blue-600 text-white rounded-md text-xs font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="px-3 py-2 bg-blue-600 text-white rounded-md text-xs font-semibold hover:bg-red-600 transition-colors border-2 border-green-500"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
