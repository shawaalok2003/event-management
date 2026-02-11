'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin-layout';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders');
            const data = await res.json();
            setOrders(data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        } catch {
            console.error('Failed to fetch orders');
        } finally {
            setIsLoading(false);
        }
    };

    const updateStatus = async (orderId: string, newStatus: string) => {
        try {
            const res = await fetch('/api/orders/status', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, status: newStatus }),
            });

            if (res.ok) {
                setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
            } else {
                alert('Failed to update status');
            }
        } catch {
            alert('An error occurred');
        }
    };

    return (
        <AdminLayout title="Manage Orders">
            <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 border-b-2 border-gray-300">
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Order ID</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Customer</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Email</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Amount</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Status</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Date</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700 text-center">Update Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">Loading orders...</td>
                                </tr>
                            ) : orders.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">No orders found.</td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-mono font-bold text-gray-800">#{order.id}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">{order.userName}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{order.userEmail}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-blue-700">₹{order.total.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                                                order.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                order.status === 'dispatched' ? 'bg-blue-100 text-blue-700' :
                                                order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                'bg-gray-100 text-gray-700'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center gap-1">
                                                {['approved', 'dispatched', 'completed'].map((status) => (
                                                    <button
                                                        key={status}
                                                        onClick={() => updateStatus(order.id, status)}
                                                        disabled={order.status === status}
                                                        className={`px-2 py-1 rounded text-xs font-bold capitalize transition-colors ${
                                                            order.status === status
                                                                ? 'bg-gray-800 text-white cursor-default'
                                                                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-100'
                                                        }`}
                                                    >
                                                        {status}
                                                    </button>
                                                ))}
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
                    Total Orders: <span className="font-bold text-gray-800">{orders.length}</span>
                </p>
            </div>
        </AdminLayout>
    );
}
