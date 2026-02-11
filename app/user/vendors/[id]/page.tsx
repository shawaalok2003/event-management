'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

type Product = {
    id: string;
    vendorId: string;
    name: string;
    price: number;
    image?: string;
    quantity: number;
    status: string;
};

type Vendor = { id: string; name: string; email: string; category?: string };

export default function ShopItemsPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [vendor, setVendor] = useState<Vendor | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [vRes, pRes] = await Promise.all([
                    fetch('/api/vendors'),
                    fetch('/api/products'),
                ]);
                const vendors: Vendor[] = await vRes.json();
                const allProducts: Product[] = await pRes.json();
                setVendor(vendors.find(v => v.id === id) || null);
                setProducts(allProducts.filter(p => p.vendorId === id && p.status === 'active'));
            } catch {
                /* ignore */
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const addToCart = (product: Product) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find((item: { productId: string }) => item.productId === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image || '',
                quantity: 1,
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${product.name} added to cart!`);
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    if (loading)
        return <div className="min-h-screen bg-gray-300 flex items-center justify-center text-gray-500">Loading...</div>;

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

            {/* Vendor Name Title */}
            <div className="flex justify-center mb-2">
                <div className="px-10 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">
                    {vendor?.name || 'Vendor'}
                </div>
            </div>

            {/* Products Label */}
            <div className="flex justify-center mb-6">
                <span className="text-gray-700 font-semibold text-sm">Products</span>
            </div>

            {/* Product Cards */}
            <div className="px-8">
                {products.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No products available from this vendor.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-xl p-5 text-gray-800 flex flex-col items-center min-h-[180px] border-2 border-green-500 shadow-sm"
                            >
                                {product.image && (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-16 h-16 rounded-md object-cover mb-3 border border-white/30"
                                    />
                                )}
                                <h3 className="text-sm font-semibold mb-1">{product.name}</h3>
                                <p className="text-xs text-gray-500 mb-4">₹{product.price}</p>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="mt-auto px-4 py-1 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
