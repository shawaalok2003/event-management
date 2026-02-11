import { NextRequest, NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'user') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { orderId } = await request.json();
        if (!orderId) return NextResponse.json({ error: 'Order ID required' }, { status: 400 });

        const orders = await getOrders();
        const idx = orders.findIndex((o: any) => o.id === orderId && o.userId === session.id);
        if (idx === -1) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

        const order = orders[idx];
        if (['completed', 'cancelled'].includes(order.status)) {
            return NextResponse.json({ error: 'Order cannot be cancelled' }, { status: 400 });
        }

        orders[idx] = { ...order, status: 'cancelled' };
        await saveOrders(orders);
        return NextResponse.json(orders[idx]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to cancel order' }, { status: 500 });
    }
}
