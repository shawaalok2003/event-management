'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Order } from '@/lib/types';

export default function VendorOrdersPage() {
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [updatingOrder, setUpdatingOrder] = useState<Order | null>(null);
    const [selectedStatus, setSelectedStatus] = useState('');

    useEffect(() => {
        fetch('/api/orders/vendor')
            .then(res => res.json())
            .then(data => setOrders(data))
            .catch(() => {})
            .finally(() => setIsLoading(false));
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const handleDelete = async (orderId: string) => {
        if (!confirm('Delete this order record?')) return;
        // Mark as cancelled
        try {
            const res = await fetch('/api/orders/status', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, status: 'cancelled' }),
            });
            if (res.ok) {
                setOrders(orders.filter(o => o.id !== orderId));
            }
        } catch {
            alert('Failed to delete');
        }
    };

    const handleUpdate = async () => {
        if (!updatingOrder || !selectedStatus) return;
        try {
            const res = await fetch('/api/orders/status', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId: updatingOrder.id, status: selectedStatus }),
            });
            if (res.ok) {
                const updated = await res.json();
                setOrders(orders.map(o => o.id === updated.id ? updated : o));
                setUpdatingOrder(null);
                setSelectedStatus('');
            }
        } catch {
            alert('Failed to update');
        }
    };

    // Update view (wireframe 10)
    if (updatingOrder) {
        return (
            <div className="min-h-screen bg-gray-300">
                <div className="flex items-center justify-between px-8 py-4">
                    <button
                        onClick={() => setUpdatingOrder(null)}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Home
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
                    >
                        LogOut
                    </button>
                </div>

                <div className="flex justify-center mt-12">
                    <div className="bg-white rounded-xl p-8 min-w-[400px] text-gray-800 shadow-sm border-2 border-green-500">
                        <h2 className="text-center text-lg font-semibold mb-6">Update</h2>
                        <div className="space-y-4">
                            {[
                                { value: 'received', label: 'Received' },
                                { value: 'ready_for_shipping', label: 'Ready for Shipping' },
                                { value: 'out_for_delivery', label: 'Out For Delivery' },
                            ].map(opt => (
                                <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="status"
                                        value={opt.value}
                                        checked={selectedStatus === opt.value}
                                        onChange={() => setSelectedStatus(opt.value)}
                                        className="h-4 w-4 accent-green-400"
                                    />
                                    <span className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm font-semibold w-full">
                                        {opt.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mt-8">
                    <button
                        onClick={handleUpdate}
                        disabled={!selectedStatus}
                        className="px-8 py-3 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 border-2 border-green-500"
                    >
                        Update
                    </button>
                </div>
            </div>
        );
    }

    // Product Status table (wireframe 9)
    return (
        <div className="min-h-screen bg-gray-300">
            {/* Title */}
            <div className="flex justify-center pt-4">
                <div className="px-12 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold border-2 border-green-500">
                    Product Status
                </div>
            </div>

            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button
                    onClick={() => router.push('/vendor/dashboard')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    Home
                </button>
                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    LogOut
                </button>
            </div>

            {/* Table */}
            <div className="px-8 py-4">
                {/* Header */}
                <div className="grid grid-cols-6 gap-3 mb-3">
                    {['Name', 'E-Mail', 'Address', 'Status', 'Update', 'Delete'].map(h => (
                        <div key={h} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold text-center border-2 border-green-500">
                            {h}
                        </div>
                    ))}
                </div>

                {/* Rows */}
                {isLoading ? (
                    <div className="text-center py-8 text-gray-600 italic">Loading...</div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No orders found.</div>
                ) : (
                    <div className="space-y-3">
                        {orders.map(order => (
                            <div key={order.id} className="grid grid-cols-6 gap-3 items-center">
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center border border-gray-200">
                                    {order.userName}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center border border-gray-200">
                                    {order.userEmail}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center border border-gray-200">
                                    {order.address || 'N/A'}
                                </div>
                                <div className="px-4 py-2 bg-white text-gray-800 rounded-md text-sm text-center capitalize border border-gray-200">
                                    {order.status.replace(/_/g, ' ')}
                                </div>
                                <div className="flex justify-center">
                                    <button
                                        onClick={() => { setUpdatingOrder(order); setSelectedStatus(order.status); }}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500 w-full"
                                    >
                                        Update
                                    </button>
                                </div>
                                <div className="flex justify-center">
                                    <button
                                        onClick={() => handleDelete(order.id)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-red-600 transition-colors border-2 border-green-500 w-full"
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
