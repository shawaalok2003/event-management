import { NextRequest, NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function PATCH(request: NextRequest) {
    const session = await getSession();
    if (!session || (session.role !== 'admin' && session.role !== 'vendor')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { orderId, status } = await request.json();

        if (!orderId || !status) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const validStatuses = ['pending', 'received', 'ready_for_shipping', 'out_for_delivery', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        const orders = await getOrders();
        const orderIndex = orders.findIndex((o: any) => o.id === orderId);

        if (orderIndex === -1) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        orders[orderIndex].status = status;
        await saveOrders(orders);

        return NextResponse.json(orders[orderIndex]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
    }
}
