'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Order } from '@/lib/types';

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetch('/api/orders')
            .then(res => res.json())
            .then(data => setOrders(data.sort((a: Order, b: Order) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())))
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const statusLabel = (s: string) => {
        const map: Record<string, string> = {
            pending: 'Pending',
            received: 'Received',
            ready_for_shipping: 'Ready for Shipping',
            out_for_delivery: 'Out For Delivery',
            completed: 'Completed',
            cancelled: 'Cancelled',
        };
        return map[s] || s;
    };

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <button onClick={() => router.push('/user/dashboard')} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50">Home</button>
                <button onClick={handleLogout} className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400">LogOut</button>
            </div>

            {/* Title */}
            <div className="flex justify-center mb-6">
                <div className="px-10 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">User Order Status</div>
            </div>

            {/* Orders Table */}
            <div className="px-8">
                {loading ? (
                    <div className="text-center py-8 text-gray-600 italic">Loading orders...</div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No orders found.</div>
                ) : (
                    <div className="bg-white rounded-xl overflow-hidden border-2 border-green-500 shadow-sm">
                        {/* Header */}
                        <div className="grid grid-cols-4 gap-2 px-4 py-3 bg-blue-600 text-white text-sm font-semibold border-b border-blue-400">
                            <span>Name</span>
                            <span>E-mail</span>
                            <span>Address</span>
                            <span>Status</span>
                        </div>
                        {/* Rows */}
                        {orders.map(order => (
                            <div key={order.id} className="grid grid-cols-4 gap-2 px-4 py-3 items-center text-gray-800 text-sm border-b border-gray-200 last:border-b-0">
                                <span>{order.items.map(i => i.productName).join(', ')}</span>
                                <span className="truncate">{order.userId}</span>
                                <span className="truncate">{order.address ? `${order.address}, ${order.city || ''}, ${order.state || ''}` : 'N/A'}</span>
                                <span className={`px-2 py-1 rounded text-xs font-semibold w-fit ${
                                    order.status === 'completed' ? 'bg-green-500' :
                                    order.status === 'cancelled' ? 'bg-red-500' :
                                    order.status === 'out_for_delivery' ? 'bg-yellow-500 text-gray-900' :
                                    'bg-blue-400'
                                }`}>
                                    {statusLabel(order.status)}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
