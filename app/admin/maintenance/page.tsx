'use client';

import Link from 'next/link';
import { AdminLayout } from '@/components/admin-layout';

export default function MaintenanceMenu() {
    return (
        <AdminLayout>
            <div className="flex flex-col items-start gap-12 mt-8 ml-8">
                {/* Membership Section */}
                <div className="flex items-start gap-8">
                    <div className="px-8 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 mt-4">
                        Membership
                    </div>
                    <div className="flex flex-col gap-3">
                        <Link
                            href="/admin/maintenance/memberships?mode=add"
                            className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                        >
                            Add
                        </Link>
                        <Link
                            href="/admin/maintenance/memberships?mode=update"
                            className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                        >
                            Update
                        </Link>
                    </div>
                </div>

                {/* User Management Section */}
                <div className="flex items-start gap-8">
                    <div className="px-8 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 mt-4">
                        User Management
                    </div>
                    <div className="flex flex-col gap-3">
                        <Link
                            href="/admin/users?mode=add"
                            className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                        >
                            Add
                        </Link>
                        <Link
                            href="/admin/users?mode=update"
                            className="px-12 py-3 bg-white border-2 border-green-500 rounded-md text-base font-semibold text-gray-800 hover:bg-green-50 transition-colors text-center"
                        >
                            Update
                        </Link>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
