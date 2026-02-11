'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Package,
    Users,
    ShoppingCart,
    LogOut,
    Settings,
    Briefcase,
    PlusCircle,
    MessageSquare,
    FileText,
    CreditCard
} from 'lucide-react';

interface SidebarProps {
    role: 'admin' | 'vendor';
}

export const Sidebar = ({ role }: SidebarProps) => {
    const pathname = usePathname();
    const router = useRouter();

    const adminLinks = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Maintenance', href: '/admin/maintenance', icon: Settings },
        { name: 'Memberships', href: '/admin/maintenance/memberships', icon: CreditCard },
        { name: 'Vendors', href: '/admin/vendors', icon: Briefcase },
        { name: 'Users', href: '/admin/users', icon: Users },
        { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
        { name: 'Products', href: '/admin/products', icon: Package },
        { name: 'Requests', href: '/admin/requests', icon: FileText },
    ];

    const vendorLinks = [
        { name: 'Dashboard', href: '/vendor/dashboard', icon: LayoutDashboard },
        { name: 'My Products', href: '/vendor/products', icon: Package },
        { name: 'Add Product', href: '/vendor/products/new', icon: PlusCircle },
        { name: 'Transactions', href: '/vendor/orders', icon: ShoppingCart },
        { name: 'Request Item', href: '/vendor/requests', icon: FileText },
    ];

    const links = role === 'admin' ? adminLinks : vendorLinks;

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="flex flex-col h-screen w-64 bg-gray-900 text-white border-r border-gray-800">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    EMS Pro
                </h1>
                <p className="text-xs text-gray-400 mt-1 capitalize">{role} Portal</p>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                'flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{link.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};
