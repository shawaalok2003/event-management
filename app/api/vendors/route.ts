import { NextResponse } from 'next/server';
import { getUsers } from '@/lib/db';

export async function GET() {
    const users = await getUsers();
    const vendors = users
        .filter((u: any) => u.role === 'vendor')
        .map((u: any) => ({ id: u.id, name: u.name, email: u.email, category: u.category || 'Catering', status: u.status || 'pending' }));

    return NextResponse.json(vendors);
}
