import { NextRequest, NextResponse } from 'next/server';
import { getGuests, saveGuests } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { Guest } from '@/lib/types';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session = await getSession();
    if (!session || session.role !== 'user') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const updates = await request.json();
        const guests = await getGuests();
        const idx = guests.findIndex((g: Guest) => g.id === id && g.userId === session.id);

        if (idx === -1) {
            return NextResponse.json({ error: 'Guest not found' }, { status: 404 });
        }

        guests[idx] = { ...guests[idx], ...updates };
        await saveGuests(guests);
        return NextResponse.json(guests[idx]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update guest' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session = await getSession();
    if (!session || session.role !== 'user') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const guests = await getGuests();
        const filtered = guests.filter((g: Guest) => !(g.id === id && g.userId === session.id));

        if (filtered.length === guests.length) {
            return NextResponse.json({ error: 'Guest not found' }, { status: 404 });
        }

        await saveGuests(filtered);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete guest' }, { status: 500 });
    }
}
