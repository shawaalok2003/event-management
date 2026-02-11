import { NextRequest, NextResponse } from 'next/server';
import { getUsers } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { User } from '@/lib/types';

export async function GET(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const users = await getUsers();
        // Remove passwords before sending to frontend
        const safeUsers = users.map((u: any) => {
            const { password, passwordHash, ...rest } = u;
            return rest;
        });
        return NextResponse.json(safeUsers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
    }
}
