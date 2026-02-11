'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type CartItem = { productId: string; name: string; price: number; image?: string; quantity: number };

export default function CheckoutPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [form, setForm] = useState({
        name: '', number: '', email: '', paymentMethod: 'Cash' as 'Cash' | 'UPI',
        address: '', state: '', city: '', pinCode: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showThankYou, setShowThankYou] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('cart') || '[]');
        if (saved.length === 0) { router.push('/user/cart'); return; }
        setCart(saved);
    }, [router]);

    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleOrderNow = async () => {
        if (!form.name || !form.number || !form.email || !form.address || !form.state || !form.city || !form.pinCode) {
            alert('Please fill all fields'); return;
        }
        setIsLoading(true);
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart,
                    paymentMethod: form.paymentMethod,
                    customerPhone: form.number,
                    address: form.address,
                    state: form.state,
                    city: form.city,
                    pinCode: form.pinCode,
                }),
            });
            if (res.ok) {
                localStorage.removeItem('cart');
                setShowThankYou(true);
            } else {
                const data = await res.json();
                alert(data.error || 'Order failed');
            }
        } catch { alert('An error occurred'); }
        finally { setIsLoading(false); }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login'); router.refresh();
    };

    if (cart.length === 0 && !showThankYou) return null;

    return (
        <div className="min-h-screen bg-gray-300 relative">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button onClick={() => router.push('/user/dashboard')} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50">Home</button>
                <button onClick={handleLogout} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400">LogOut</button>
            </div>

            {/* Checkout Form */}
            <div className="flex justify-center px-8">
                <div className="bg-white rounded-xl p-8 w-full max-w-lg border-2 border-green-500 shadow-sm">
                    <h2 className="text-gray-800 text-center text-lg font-bold mb-6">Checkout</h2>
                    <div className="space-y-4">
                        {[
                            { label: 'Name', name: 'name', type: 'text' },
                            { label: 'Number', name: 'number', type: 'tel' },
                            { label: 'E-mail', name: 'email', type: 'email' },
                        ].map(f => (
                            <div key={f.name}>
                                <label className="text-gray-800 text-sm font-semibold">{f.label}</label>
                                <input
                                    name={f.name}
                                    type={f.type}
                                    value={(form as Record<string, string>)[f.name]}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                            </div>
                        ))}

                        <div>
                            <label className="text-gray-800 text-sm font-semibold">Payment Method</label>
                            <select
                                name="paymentMethod"
                                value={form.paymentMethod}
                                onChange={handleChange}
                                className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            >
                                <option value="Cash">Cash</option>
                                <option value="UPI">UPI</option>
                            </select>
                        </div>

                        {[
                            { label: 'Address', name: 'address' },
                            { label: 'State', name: 'state' },
                            { label: 'City', name: 'city' },
                            { label: 'Pin Code', name: 'pinCode' },
                        ].map(f => (
                            <div key={f.name}>
                                <label className="text-gray-800 text-sm font-semibold">{f.label}</label>
                                <input
                                    name={f.name}
                                    type="text"
                                    value={(form as Record<string, string>)[f.name]}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center mt-6">
                        <button
                            onClick={handleOrderNow}
                            disabled={isLoading}
                            className="px-8 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 disabled:opacity-50"
                        >
                            {isLoading ? 'Placing...' : 'Order Now'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Thank You Modal */}
            {showThankYou && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-blue-600 rounded-xl p-8 w-full max-w-md border-2 border-green-500 text-white text-center">
                        <h2 className="text-2xl font-bold mb-4">THANK YOU</h2>
                        <div className="bg-blue-500 rounded-lg p-4 mb-4 space-y-2 text-sm">
                            <p><span className="font-semibold">Total Amount:</span> ₹{total.toFixed(2)}</p>
                            <p><span className="font-semibold">Name:</span> {form.name}</p>
                            <p><span className="font-semibold">Number:</span> {form.number}</p>
                            <p><span className="font-semibold">E-mail:</span> {form.email}</p>
                            <p><span className="font-semibold">Payment:</span> {form.paymentMethod}</p>
                            <p><span className="font-semibold">Address:</span> {form.address}, {form.city}, {form.state} - {form.pinCode}</p>
                        </div>
                        <button
                            onClick={() => router.push('/user/dashboard')}
                            className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
