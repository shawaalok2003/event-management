import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'vendor') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const products = await getProducts();
    const vendorProducts = products.filter((p: any) => p.vendorId === session.id);

    return NextResponse.json(vendorProducts);
}
