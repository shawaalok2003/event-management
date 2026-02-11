'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin-layout';

export default function AdminRequestsPage() {
    const [requests, setRequests] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [reqRes, usersRes] = await Promise.all([
                    fetch('/api/requests'),
                    fetch('/api/admin/users'),
                ]);
                const reqs = await reqRes.json();
                const users = await usersRes.json();

                const enriched = reqs.map((r: any) => {
                    const user = users.find((u: any) => u.id === r.userId);
                    return { ...r, userName: user?.name || 'Unknown', role: user?.role || 'user' };
                });
                setRequests(enriched);
            } catch {
                console.error('Failed to fetch requests');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <AdminLayout title="Requests">
            <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 border-b-2 border-gray-300">
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">S.No</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Product Name</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Description</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Requested By</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Role</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Date</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">Loading requests...</td>
                                </tr>
                            ) : requests.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500 italic">No requests found.</td>
                                </tr>
                            ) : (
                                requests.map((r: any, index: number) => (
                                    <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-600 font-semibold">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">{r.productName}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{r.description || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{r.userEmail}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold capitalize">{r.role}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                                                r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                            }`}>
                                                {r.status}
                                            </span>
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
                    Total Requests: <span className="font-bold text-gray-800">{requests.length}</span>
                    {' | '}Pending: <span className="font-bold text-yellow-700">{requests.filter((r: any) => r.status === 'pending').length}</span>
                </p>
            </div>
        </AdminLayout>
    );
}
