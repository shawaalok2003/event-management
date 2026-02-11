'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface RequestItem {
    id: string;
    productName: string;
    description: string;
    status: string;
    createdAt: string;
}

export default function VendorRequestPage() {
    const router = useRouter();
    const [requests, setRequests] = useState<RequestItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Form state for new request
    const [productName, setProductName] = useState('');
    const [description, setDescription] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('/api/requests')
            .then(res => res.json())
            .then(data => setRequests(data))
            .catch(() => {})
            .finally(() => setIsLoading(false));
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productName, description }),
            });
            if (res.ok) {
                const newReq = await res.json();
                setRequests(prev => [newReq, ...prev]);
                setProductName('');
                setDescription('');
                setMessage('Request submitted!');
                setShowForm(false);
            } else {
                setMessage('Failed to submit');
            }
        } catch {
            setMessage('An error occurred');
        }
    };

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
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-10 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    Request Item
                </button>
                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500"
                >
                    LogOut
                </button>
            </div>

            {/* Request Form (toggle) */}
            {showForm && (
                <div className="px-8 py-4">
                    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 max-w-md space-y-4 border-2 border-green-500 shadow-sm">
                        <input
                            type="text"
                            placeholder="Item Name"
                            value={productName}
                            onChange={e => setProductName(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-md bg-white text-gray-800 placeholder-gray-500 font-semibold border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        <textarea
                            placeholder="Description"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-md bg-white text-gray-800 placeholder-gray-500 font-semibold border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 min-h-[80px]"
                        />
                        {message && <p className="text-green-600 text-sm font-semibold">{message}</p>}
                        <button
                            type="submit"
                            className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                        >
                            Submit Request
                        </button>
                    </form>
                </div>
            )}

            {/* Items Grid */}
            <div className="px-8 py-4">
                {isLoading ? (
                    <div className="text-center py-8 text-gray-600 italic">Loading...</div>
                ) : requests.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No request items yet.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {requests.map((req, index) => (
                            <div key={req.id} className="bg-white rounded-xl p-5 text-gray-800 flex flex-col items-center justify-center min-h-[150px] border-2 border-green-500 shadow-sm">
                                <div className="w-20 h-20 bg-gray-100 border-2 border-gray-300 rounded-md mb-3"></div>
                                <p className="text-sm font-semibold text-center">
                                    Item {index + 1}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
