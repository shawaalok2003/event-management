'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface AdminLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export function AdminLayout({ children, title }: AdminLayoutProps) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <Link
                    href="/admin/dashboard"
                    className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors"
                >
                    Home
                </Link>

                {title && (
                    <div className="bg-white border-2 border-green-500 rounded-md px-8 py-2">
                        <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
                    </div>
                )}

                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400 transition-colors"
                >
                    LogOut
                </button>
            </div>

            {/* Content */}
            <div className="px-8 py-4">
                {children}
            </div>
        </div>
    );
}
