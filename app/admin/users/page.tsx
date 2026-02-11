'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/admin-layout';
import { User } from '@/lib/types';

export default function AdminUsersPage() {
    return (
        <Suspense fallback={<AdminLayout><div className="p-8 text-center text-gray-500">Loading...</div></AdminLayout>}>
            <AdminUsersContent />
        </Suspense>
    );
}

function AdminUsersContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const mode = searchParams.get('mode'); // 'add' | 'update' | null

    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Add form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (mode === 'update') {
            setIsLoading(true);
            fetch('/api/admin/users')
                .then(res => res.json())
                .then(data => setUsers(data.filter((u: User) => u.role === 'user')))
                .catch(() => console.error('Failed to fetch users'))
                .finally(() => setIsLoading(false));
        }
    }, [mode]);

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role: 'user' }),
            });
            const data = await res.json();
            if (res.ok) {
                setMessage('User added successfully!');
                setName(''); setEmail(''); setPassword('');
            } else {
                setMessage(data.error || 'Failed to add user');
            }
        } catch {
            setMessage('An error occurred');
        }
    };

    // Default wireframe view (no mode)
    if (!mode) {
        return (
            <AdminLayout>
                <div className="flex flex-col items-start gap-12 mt-8 ml-8">
                    {/* Membership Section */}
                    <div className="flex items-start gap-8">
                        <div className="px-8 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 mt-4">
                            Membership
                        </div>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => router.push('/admin/maintenance/memberships?mode=add')}
                                className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                            >
                                Add
                            </button>
                            <button
                                onClick={() => router.push('/admin/maintenance/memberships?mode=update')}
                                className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                            >
                                Update
                            </button>
                        </div>
                    </div>

                    {/* User Management Section */}
                    <div className="flex items-start gap-8">
                        <div className="px-8 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 mt-4">
                            User Management
                        </div>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => router.push('/admin/users?mode=add')}
                                className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                            >
                                Add
                            </button>
                            <button
                                onClick={() => router.push('/admin/users?mode=update')}
                                className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    // Add User view
    if (mode === 'add') {
        return (
            <AdminLayout title="Add User">
                <div className="max-w-md mx-auto mt-8">
                    <form onSubmit={handleAddUser} className="bg-white border-2 border-green-500 rounded-md p-8 space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-1">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                required
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-md focus:border-green-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-md focus:border-green-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-md focus:border-green-500 focus:outline-none"
                            />
                        </div>
                        {message && (
                            <p className={`text-sm font-semibold ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                                {message}
                            </p>
                        )}
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                className="px-8 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors"
                            >
                                Add User
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push('/admin/users')}
                                className="px-8 py-2 bg-white border-2 border-green-500 text-gray-700 font-semibold rounded-md hover:bg-green-50 transition-colors"
                            >
                                Back
                            </button>
                        </div>
                    </form>
                </div>
            </AdminLayout>
        );
    }

    // Update User view (table)
    return (
        <AdminLayout title="Update Users">
            <div className="mb-4">
                <button
                    onClick={() => router.push('/admin/users')}
                    className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                >
                    ← Back
                </button>
            </div>
            <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 border-b-2 border-gray-300">
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">S.No</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Name</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Email</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Role</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Joined</th>
                                <th className="px-6 py-3 text-sm font-bold text-gray-700">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500 italic">Loading users...</td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500 italic">No users found.</td>
                                </tr>
                            ) : (
                                users.map((user, index) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-600 font-semibold">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">{user.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase">
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                                                Active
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
                    Total Users: <span className="font-bold text-gray-800">{users.length}</span>
                </p>
            </div>
        </AdminLayout>
    );
}
