import { NextRequest, NextResponse } from 'next/server';
import { getProducts, saveProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { Product } from '@/lib/types';

export async function GET(request: NextRequest) {
    const session = await getSession();
    const products = await getProducts();

    // If vendor, maybe filter by their products? 
    // No, the prompt says "Admin can manage all, Vendor can manage own"
    // Let's handle filtering in the specialized /api/products/vendor route later if needed

    return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || (session.role !== 'vendor' && session.role !== 'admin')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { name, description, price, quantity, category } = body;

        if (!name || !price || !quantity) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const products = await getProducts();
        const newProduct: Product = {
            id: generateId(),
            vendorId: session.id,
            name,
            description: description || '',
            price: Number(price),
            quantity: Number(quantity),
            category: category || 'General',
            status: 'active',
            createdAt: new Date().toISOString(),
        };

        products.push(newProduct);
        await saveProducts(products);

        return NextResponse.json(newProduct);
    } catch (error) {
        return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
}
