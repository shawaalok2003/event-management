'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type CartItem = {
    productId: string;
    name: string;
    price: number;
    image?: string;
    quantity: number;
};

export default function CartPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const router = useRouter();

    useEffect(() => {
        const raw: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
        // Filter out corrupted/stale items that have no name or invalid price
        const valid = raw.filter(item => item.name && typeof item.price === 'number' && !isNaN(item.price) && item.price > 0);
        if (valid.length !== raw.length) {
            localStorage.setItem('cart', JSON.stringify(valid));
        }
        setCart(valid);
    }, []);

    const persist = (updated: CartItem[]) => {
        setCart(updated);
        localStorage.setItem('cart', JSON.stringify(updated));
    };

    const updateQuantity = (productId: string, qty: number) => {
        persist(cart.map(item => item.productId === productId ? { ...item, quantity: Math.max(1, qty) } : item));
    };

    const removeItem = (productId: string) => persist(cart.filter(item => item.productId !== productId));

    const deleteAll = () => { localStorage.removeItem('cart'); setCart([]); };

    const grandTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 flex-wrap gap-2">
                <button onClick={() => router.push('/user/dashboard')} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50">Home</button>
                <button onClick={() => router.back()} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50">View Product</button>
                <button onClick={() => router.push('/user/orders')} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50">Product Status</button>
                <button onClick={handleLogout} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400">LogOut</button>
            </div>

            {/* Title */}
            <div className="flex justify-center mb-6">
                <div className="px-16 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">Shopping Cart</div>
            </div>

            {cart.length === 0 ? (
                <div className="text-center py-12 text-gray-600 italic">Your cart is empty.</div>
            ) : (
                <div className="px-6">
                    {/* Table Header */}
                    <div className="grid grid-cols-6 gap-3 mb-3">
                        {['Image', 'Name', 'Price', 'Quantity', 'Total Price', 'Action'].map(h => (
                            <div key={h} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold text-center">
                                {h}
                            </div>
                        ))}
                    </div>

                    {/* Table Rows */}
                    {cart.map((item, index) => (
                        <div key={`${item.productId}-${index}`} className="grid grid-cols-6 gap-3 mb-3 items-center">
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                {item.image ? (
                                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover mx-auto" />
                                ) : (
                                    <span>Image</span>
                                )}
                            </div>
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                {item.name}
                            </div>
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                ₹{item.price}/-
                            </div>
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                <select
                                    value={item.quantity}
                                    onChange={e => updateQuantity(item.productId, Number(e.target.value))}
                                    className="bg-white text-gray-800 rounded px-2 py-1 text-sm"
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                ₹{(item.price * item.quantity).toFixed(0)}/-
                            </div>
                            <div className="px-4 py-3 bg-white text-gray-800 rounded-md text-sm font-semibold text-center border border-gray-200">
                                <button onClick={() => removeItem(item.productId)} className="px-3 py-1 bg-white text-gray-800 rounded text-xs font-semibold hover:bg-gray-100 border border-gray-300">
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Grand Total Row */}
                    <div className="flex items-center gap-3 mt-4">
                        <div className="flex-1 flex items-center justify-between px-6 py-2 bg-blue-600 text-white rounded-md font-semibold border-2 border-green-500">
                            <span>Grand Total</span>
                            <span>₹{grandTotal.toFixed(0)}/-</span>
                        </div>
                        <button onClick={deleteAll} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50">
                            Delete All
                        </button>
                    </div>

                    {/* Proceed to Checkout */}
                    <div className="flex justify-center mt-8 mb-8">
                        <button
                            onClick={() => router.push('/user/checkout')}
                            className="px-10 py-3 bg-white border-2 border-green-500 rounded-md font-semibold text-sm text-gray-700 hover:bg-green-50 transition-colors"
                        >
                            Proceed to CheckOut
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
