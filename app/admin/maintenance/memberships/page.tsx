'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';

type Plan = '6m' | '1y' | '2y';

type Membership = {
    id: string;
    membershipNumber: string;
    memberType: 'user' | 'vendor';
    memberId: string;
    plan: Plan;
    startDate: string;
    endDate: string;
    status: 'active' | 'cancelled';
};

type Member = {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'vendor' | 'admin';
};

const planLabels: Record<Plan, string> = {
    '6m': '6 months (default)',
    '1y': '1 year',
    '2y': '2 years',
};

export default function MembershipsPage() {
    const [memberships, setMemberships] = useState<Membership[]>([]);
    const [members, setMembers] = useState<Member[]>([]);
    const [memberType, setMemberType] = useState<'user' | 'vendor'>('user');
    const [selectedMemberId, setSelectedMemberId] = useState('');
    const [plan, setPlan] = useState<Plan>('6m');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const load = async () => {
            try {
                setFetching(true);
                const [usersRes, memRes] = await Promise.all([
                    fetch('/api/admin/users'),
                    fetch('/api/admin/memberships'),
                ]);
                const users = await usersRes.json();
                const mems = await memRes.json();
                setMembers(users);
                setMemberships(mems);
            } catch (err) {
                setError('Failed to load memberships');
            } finally {
                setFetching(false);
            }
        };
        load();
    }, []);

    useEffect(() => {
        const firstMatch = members.find((m) => m.role === memberType);
        if (firstMatch) {
            setSelectedMemberId(firstMatch.id);
        }
    }, [memberType, members]);

    const filteredMembers = useMemo(() => members.filter((m) => m.role === memberType), [members, memberType]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedMemberId) {
            setError('Select a member');
            return;
        }
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const res = await fetch('/api/admin/memberships', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memberId: selectedMemberId, memberType, plan }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Failed to create membership');
            } else {
                setMemberships((prev) => [...prev, data]);
                setSuccess('Membership created');
            }
        } catch (err) {
            setError('Failed to create membership');
        } finally {
            setLoading(false);
        }
    };

    const actOnMembership = async (id: string, action: 'extend' | 'cancel', newPlan?: Plan) => {
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const res = await fetch(`/api/admin/memberships/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action, plan: newPlan }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Update failed');
            } else {
                setMemberships((prev) => prev.map((m) => (m.id === id ? data : m)));
                setSuccess(action === 'cancel' ? 'Membership cancelled' : 'Membership updated');
            }
        } catch (err) {
            setError('Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout title="Memberships">
            {/* Add Membership Form */}
            <div className="bg-white rounded-lg border border-gray-300 shadow-sm p-6 mb-6">
                <form onSubmit={handleCreate}>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">Add Membership</h3>
                    <p className="text-sm text-gray-500 mb-4">All fields mandatory. Default plan is 6 months.</p>
                    {error && <div className="rounded-md bg-red-100 border border-red-300 px-4 py-3 text-sm text-red-700 mb-4">{error}</div>}
                    {success && <div className="rounded-md bg-green-100 border border-green-300 px-4 py-3 text-sm text-green-700 mb-4">{success}</div>}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <div className="space-y-2">
                            <p className="text-sm font-semibold text-gray-700">Member Type</p>
                            <div className="flex items-center space-x-3">
                                <label className="flex items-center space-x-2 text-sm text-gray-700">
                                    <input
                                        type="radio"
                                        name="memberType"
                                        value="user"
                                        checked={memberType === 'user'}
                                        onChange={() => setMemberType('user')}
                                        className="h-4 w-4 accent-blue-600"
                                    />
                                    <span>User</span>
                                </label>
                                <label className="flex items-center space-x-2 text-sm text-gray-700">
                                    <input
                                        type="radio"
                                        name="memberType"
                                        value="vendor"
                                        checked={memberType === 'vendor'}
                                        onChange={() => setMemberType('vendor')}
                                        className="h-4 w-4 accent-blue-600"
                                    />
                                    <span>Vendor</span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Select Member</label>
                            <select
                                className="w-full rounded-md border-2 border-blue-300 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-blue-500"
                                value={selectedMemberId}
                                onChange={(e) => setSelectedMemberId(e.target.value)}
                                required
                            >
                                <option value="" disabled className="text-gray-500">
                                    {filteredMembers.length === 0 ? 'No members available' : 'Choose a member'}
                                </option>
                                {filteredMembers.map((m) => (
                                    <option key={m.id} value={m.id} className="text-gray-800">{`${m.name} (${m.email})`}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2 mb-4">
                        <p className="text-sm font-semibold text-gray-700">Plan Duration</p>
                        <div className="flex flex-wrap gap-3">
                            {(['6m', '1y', '2y'] as Plan[]).map((p) => (
                                <label key={p} className={`flex items-center space-x-2 rounded-md border-2 px-3 py-2 cursor-pointer ${plan === p ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                    <input
                                        type="radio"
                                        name="plan"
                                        value={p}
                                        checked={plan === p}
                                        onChange={() => setPlan(p)}
                                        className="h-4 w-4 text-blue-600"
                                    />
                                    <span className="text-sm text-gray-700">{planLabels[p]}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-colors text-sm disabled:opacity-50">
                            {loading ? 'Creating...' : 'Create Membership'}
                        </button>
                    </div>
                </form>
            </div>

                {/* Existing Memberships Table */}
                <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">Existing Memberships</h3>
                            <p className="text-sm text-gray-500">Extend, change plan, or cancel.</p>
                        </div>
                        <button onClick={() => window.location.reload()} className="px-4 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded hover:bg-gray-200 transition-colors">Refresh</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 border-b-2 border-gray-300">
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">Member</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">Number</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">Plan</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">Start</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">End</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700">Status</th>
                                    <th className="px-4 py-3 text-sm font-bold text-gray-700 text-right">Actions</th>
                                </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {fetching ? (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-10 text-center text-gray-400 italic">Loading memberships...</td>
                                        </tr>
                                    ) : memberships.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-10 text-center text-gray-400 italic">No memberships yet.</td>
                                        </tr>
                                    ) : (
                                        memberships.map((m) => {
                                            const member = members.find((u) => u.id === m.memberId);
                                            return (
                                                <tr key={m.id} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 text-sm text-gray-800">
                                                        <p className="font-semibold">{member?.name || m.memberId}</p>
                                                        <p className="text-xs text-gray-500 capitalize">{m.memberType}</p>
                                                    </td>
                                                    <td className="px-4 py-3 text-sm font-mono text-gray-700">{m.membershipNumber}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-700">{planLabels[m.plan]}</td>
                                                    <td className="px-4 py-3 text-xs text-gray-500">{new Date(m.startDate).toLocaleDateString()}</td>
                                                    <td className="px-4 py-3 text-xs text-gray-500">{new Date(m.endDate).toLocaleDateString()}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${m.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                            {m.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-right text-sm space-x-2">
                                                        <button
                                                            disabled={loading}
                                                            onClick={() => actOnMembership(m.id, 'extend', m.plan)}
                                                            className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                                                        >
                                                            Extend
                                                        </button>
                                                        <button
                                                            disabled={loading}
                                                            onClick={() => actOnMembership(m.id, 'extend', '6m')}
                                                            className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded hover:bg-gray-300 transition-colors disabled:opacity-50"
                                                        >
                                                            Default 6m
                                                        </button>
                                                        <button
                                                            disabled={loading}
                                                            onClick={() => actOnMembership(m.id, 'cancel')}
                                                            className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded hover:bg-red-700 transition-colors disabled:opacity-50"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                </div>
        </AdminLayout>
    );
}
