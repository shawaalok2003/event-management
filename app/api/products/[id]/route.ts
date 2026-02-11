import { NextRequest, NextResponse } from 'next/server';
import { getProducts, updateRecord, deleteRecord } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { Product } from '@/lib/types';

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getSession();
    if (!session || (session.role !== 'vendor' && session.role !== 'admin')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const body = await request.json();

        // Ownership check for vendors
        if (session.role === 'vendor') {
            const products = await getProducts();
            const product = products.find((p: Product) => p.id === id);
            if (!product || product.vendorId !== session.id) {
                return NextResponse.json({ error: 'Unauthorized ownership' }, { status: 401 });
            }
        }

        const updatedProduct = await updateRecord('products.json', id, body);
        if (!updatedProduct) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json(updatedProduct);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getSession();
    if (!session || (session.role !== 'vendor' && session.role !== 'admin')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;

        // Ownership check for vendors
        if (session.role === 'vendor') {
            const products = await getProducts();
            const product = products.find((p: Product) => p.id === id);
            if (!product || product.vendorId !== session.id) {
                return NextResponse.json({ error: 'Unauthorized ownership' }, { status: 401 });
            }
        }

        const deleted = await deleteRecord('products.json', id);
        if (!deleted) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
