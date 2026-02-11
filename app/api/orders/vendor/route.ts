import { NextRequest, NextResponse } from 'next/server';
import { getOrders, getProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'vendor') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const products = await getProducts();
    const vendorProductIds = products
        .filter((p: any) => p.vendorId === session.id)
        .map((p: any) => p.id);

    const orders = await getOrders();
    const vendorOrders = orders.filter((o: any) =>
        o.items.some((item: any) => vendorProductIds.includes(item.productId))
    );

    return NextResponse.json(vendorOrders);
}
