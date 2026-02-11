'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';
import { Button } from './ui-kit';

export const Navbar = () => {
    const router = useRouter();
    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/user/dashboard" className="text-xl font-bold text-blue-600">
                            EMS
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link href="/user/vendors" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">Vendors</Link>
                            <Link href="/user/dashboard" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">Products</Link>
                            <Link href="/user/orders" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">Order Status</Link>
                            <Link href="/user/guests" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">Guest List</Link>
                            <Link href="/user/requests" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">Request Item</Link>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link href="/user/cart">
                            <Button variant="ghost" size="icon" className="relative">
                                <ShoppingCart className="h-5 w-5" />
                                {/* Cart badge could go here */}
                            </Button>
                        </Link>
                        <Button variant="ghost" size="icon" onClick={handleLogout}>
                            <LogOut className="h-5 w-5 text-gray-500" />
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};
