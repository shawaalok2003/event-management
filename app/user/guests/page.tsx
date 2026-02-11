'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Guest {
    id: string;
    name: string;
    email: string;
    attending: boolean;
    notes?: string;
}

export default function GuestListPage() {
    const router = useRouter();
    const [guests, setGuests] = useState<Guest[]>([]);
    const [form, setForm] = useState({ name: '', email: '', attending: true, notes: '' });
    const [editingId, setEditingId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);

    const load = async () => {
        const res = await fetch('/api/guests');
        const data = await res.json();
        setGuests(data);
    };

    useEffect(() => { load(); }, []);

    const resetForm = () => {
        setForm({ name: '', email: '', attending: true, notes: '' });
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const url = editingId ? `/api/guests/${editingId}` : '/api/guests';
        const method = editingId ? 'PATCH' : 'POST';
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form }),
        });
        if (res.ok) { await load(); resetForm(); }
        else alert('Save failed');
        setIsLoading(false);
    };

    const handleEdit = (guest: Guest) => {
        setEditingId(guest.id);
        setForm({ name: guest.name, email: guest.email, attending: guest.attending, notes: guest.notes || '' });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this guest?')) return;
        const res = await fetch(`/api/guests/${id}`, { method: 'DELETE' });
        if (res.ok) load();
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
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
                <div className="px-10 py-2 bg-blue-600 text-white rounded-md text-base font-semibold border-2 border-green-500">Guest List</div>
            </div>

            <div className="px-8">
                {/* Add Guest toggle */}
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}
                        className="px-5 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold border-2 border-green-500 hover:bg-blue-700"
                    >
                        {showForm ? 'Cancel' : '+ Add Guest'}
                    </button>
                </div>

                {/* Add/Edit Form */}
                {showForm && (
                    <div className="bg-white rounded-xl p-6 mb-6 border-2 border-green-500 shadow-sm">
                        <h3 className="text-gray-800 font-semibold mb-4">{editingId ? 'Update Guest' : 'Add Guest'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="text-gray-800 text-sm font-semibold">Guest Name</label>
                                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400" placeholder="Jane Doe" />
                            </div>
                            <div>
                                <label className="text-gray-800 text-sm font-semibold">Email</label>
                                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400" placeholder="jane@example.com" />
                            </div>
                            <div className="flex items-center space-x-2">
                                <input id="attending" type="checkbox" checked={form.attending} onChange={e => setForm({ ...form, attending: e.target.checked })} className="h-4 w-4" />
                                <label htmlFor="attending" className="text-gray-800 text-sm">Attending</label>
                            </div>
                            <div>
                                <label className="text-gray-800 text-sm font-semibold">Notes</label>
                                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-md text-gray-800 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400" placeholder="Any special info..." />
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" disabled={isLoading} className="px-5 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 disabled:opacity-50">
                                    {isLoading ? 'Saving...' : editingId ? 'Update' : 'Add'}
                                </button>
                                {editingId && (
                                    <button type="button" onClick={resetForm} className="px-5 py-2 bg-gray-200 rounded-md text-sm font-semibold text-gray-700 hover:bg-gray-300">Cancel Edit</button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                {/* Guest Table */}
                {guests.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 italic">No guests added yet.</div>
                ) : (
                    <div className="bg-white rounded-xl overflow-hidden border-2 border-green-500 shadow-sm">
                        <div className="grid grid-cols-5 gap-2 px-4 py-3 bg-blue-600 text-white text-sm font-semibold border-b border-blue-400">
                            <span>Name</span>
                            <span>Email</span>
                            <span>Attending</span>
                            <span>Notes</span>
                            <span>Action</span>
                        </div>
                        {guests.map(g => (
                            <div key={g.id} className="grid grid-cols-5 gap-2 px-4 py-3 items-center text-gray-800 text-sm border-b border-gray-200 last:border-b-0">
                                <span>{g.name}</span>
                                <span className="truncate">{g.email}</span>
                                <span>{g.attending ? 'Yes' : 'No'}</span>
                                <span className="truncate">{g.notes || '-'}</span>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(g)} className="px-3 py-1 bg-yellow-500 text-white rounded text-xs font-semibold hover:bg-yellow-600">Edit</button>
                                    <button onClick={() => handleDelete(g.id)} className="px-3 py-1 bg-red-500 text-white rounded text-xs font-semibold hover:bg-red-600">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
