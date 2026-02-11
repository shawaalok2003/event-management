import { NextRequest, NextResponse } from 'next/server';
import { getGuests, saveGuests } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { Guest } from '@/lib/types';

export async function GET() {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const guests = await getGuests();
    if (session.role === 'admin') return NextResponse.json(guests);

    const mine = guests.filter((g: Guest) => g.userId === session.id);
    return NextResponse.json(mine);
}

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'user') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { name, email, attending, notes } = await request.json();
        if (!name || !email || typeof attending !== 'boolean') {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const guests = await getGuests();
        const newGuest: Guest = {
            id: generateId(),
            userId: session.id,
            name,
            email,
            attending,
            notes,
            createdAt: new Date().toISOString(),
        };

        guests.push(newGuest);
        await saveGuests(guests);

        return NextResponse.json(newGuest);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to add guest' }, { status: 500 });
    }
}
