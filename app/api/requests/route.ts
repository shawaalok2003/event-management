import { NextRequest, NextResponse } from 'next/server';
import { getRequests, saveRequests } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { ProductRequest } from '@/lib/types';

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || (session.role !== 'user' && session.role !== 'vendor')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { productName, description } = await request.json();

        if (!productName) {
            return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
        }

        const requests = await getRequests();
        const newRequest: ProductRequest = {
            id: generateId(),
            userId: session.id,
            productName,
            description: description || '',
            userEmail: session.email,
            status: 'pending',
            createdAt: new Date().toISOString(),
        };

        requests.push(newRequest);
        await saveRequests(requests);

        return NextResponse.json(newRequest);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to submit request' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const requests = await getRequests();

    if (session.role === 'admin') return NextResponse.json(requests);

    const userRequests = requests.filter((r: any) => r.userId === session.id);
    return NextResponse.json(userRequests);
}
