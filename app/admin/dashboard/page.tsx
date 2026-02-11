import Link from 'next/link';
import { getUsers, getProducts, getOrders } from '@/lib/db';
import { LogoutButton } from './logout-button';

export default async function AdminDashboard() {
    const [users, products, orders] = await Promise.all([
        getUsers(),
        getProducts(),
        getOrders(),
    ]);

    const vendors = users.filter((u: any) => u.role === 'vendor');
    const regularUsers = users.filter((u: any) => u.role === 'user');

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
                <LogoutButton />
            </div>

            {/* Welcome Message */}
            <div className="flex flex-col items-center justify-center mt-8">
                <div className="w-full max-w-lg bg-white border-2 border-green-500 rounded-md py-3 text-center">
                    <h1 className="text-xl font-semibold text-gray-800">Welcome Admin</h1>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="flex justify-center gap-8 mt-6">
                <div className="bg-white rounded-md border border-gray-300 px-6 py-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">{regularUsers.length}</p>
                    <p className="text-xs text-gray-500 font-semibold">Users</p>
                </div>
                <div className="bg-white rounded-md border border-gray-300 px-6 py-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">{vendors.length}</p>
                    <p className="text-xs text-gray-500 font-semibold">Vendors</p>
                </div>
                <div className="bg-white rounded-md border border-gray-300 px-6 py-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">{products.length}</p>
                    <p className="text-xs text-gray-500 font-semibold">Products</p>
                </div>
                <div className="bg-white rounded-md border border-gray-300 px-6 py-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">{orders.length}</p>
                    <p className="text-xs text-gray-500 font-semibold">Orders</p>
                </div>
            </div>

            {/* Main Action Buttons */}
            <div className="flex items-center justify-center gap-16 mt-20">
                <Link
                    href="/admin/users"
                    className="px-12 py-4 bg-white border-2 border-green-500 rounded-md text-lg font-semibold text-gray-800 hover:bg-green-50 transition-colors shadow-sm"
                >
                    Maintain User
                </Link>
                <Link
                    href="/admin/vendors"
                    className="px-12 py-4 bg-white border-2 border-green-500 rounded-md text-lg font-semibold text-gray-800 hover:bg-green-50 transition-colors shadow-sm"
                >
                    Maintain Vendor
                </Link>
            </div>

            {/* Quick Links */}
            <div className="flex justify-center gap-4 mt-12">
                <Link
                    href="/admin/orders"
                    className="px-6 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    Orders
                </Link>
                <Link
                    href="/admin/products"
                    className="px-6 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    Products
                </Link>
                <Link
                    href="/admin/maintenance"
                    className="px-6 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    Maintenance
                </Link>
                <Link
                    href="/admin/requests"
                    className="px-6 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    Requests
                </Link>
            </div>
        </div>
    );
}
