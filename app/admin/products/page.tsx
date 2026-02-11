'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Product } from '@/lib/types';

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch('/api/products');
            const data = await res.json();
            setProducts(data);
        } catch {
            console.error('Failed to fetch products');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleStatus = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        try {
            const res = await fetch(`/api/products/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                setProducts(products.map(p => p.id === id ? { ...p, status: newStatus as 'active' | 'inactive' | 'suspended' } : p));
            }
        } catch {
            alert('Failed to update product status');
        }
    };

    const deleteProduct = async (id: string) => {
        if (!confirm('Permanently delete this product?')) return;
        try {
            const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setProducts(products.filter(p => p.id !== id));
            }
        } catch {
            alert('Failed to delete product');
        }
    };

    return (
        <AdminLayout title="Platform Products">
            <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 border-b-2 border-gray-300">
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">S.No</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Product Name</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Category</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Price</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Stock</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Status</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">Loading products...</td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">No products found.</td>
                                </tr>
                            ) : (
                                products.map((product, index) => (
                                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-600 font-semibold">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">{product.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-blue-700">₹{product.price}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{product.quantity}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                                                product.status === 'active' ? 'bg-green-100 text-green-700' :
                                                product.status === 'suspended' ? 'bg-red-100 text-red-700' :
                                                'bg-gray-100 text-gray-700'
                                            }`}>
                                                {product.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() => toggleStatus(product.id, product.status)}
                                                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors ${
                                                        product.status === 'active'
                                                            ? 'bg-red-600 text-white hover:bg-red-700'
                                                            : 'bg-green-600 text-white hover:bg-green-700'
                                                    }`}
                                                >
                                                    {product.status === 'active' ? 'Suspend' : 'Activate'}
                                                </button>
                                                <button
                                                    onClick={() => deleteProduct(product.id)}
                                                    className="px-3 py-1 bg-gray-600 text-white text-xs font-semibold rounded hover:bg-gray-700 transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <p className="text-sm text-gray-600 font-medium">
                    Total Products: <span className="font-bold text-gray-800">{products.length}</span>
                </p>
            </div>
        </AdminLayout>
    );
}

