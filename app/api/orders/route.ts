import { NextRequest, NextResponse } from 'next/server';
import { getOrders, saveOrders, getProducts, saveProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { Order, OrderItem } from '@/lib/types';

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'user') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { items, paymentMethod, customerPhone, address, state, city, pinCode } = await request.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
        }

        const products = await getProducts();
        const orders = await getOrders();

        const orderItems: OrderItem[] = [];
        let total = 0;

        // Validate and update stock
        for (const item of items) {
            const product = products.find((p: any) => p.id === item.productId);
            if (!product || product.quantity < item.quantity) {
                return NextResponse.json(
                    { error: `Product ${product?.name || 'Unknown'} is out of stock` },
                    { status: 400 }
                );
            }

            product.quantity -= item.quantity;
            total += product.price * item.quantity;
            orderItems.push({
                productId: product.id,
                productName: product.name,
                price: product.price,
                quantity: item.quantity,
            });
        }

        const newOrder: Order = {
            id: generateId(),
            userId: session.id,
            vendorId: 'various',
            items: orderItems,
            total,
            status: 'pending',
            userEmail: session.email,
            userName: session.name,
            customerPhone: customerPhone || '',
            paymentMethod: paymentMethod || 'Cash',
            address: address || '',
            state: state || '',
            city: city || '',
            pinCode: pinCode || '',
            createdAt: new Date().toISOString(),
        };

        orders.push(newOrder);
        await saveOrders(orders);
        await saveProducts(products);

        return NextResponse.json(newOrder);
    } catch (error) {
        console.error('Order error:', error);
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const orders = await getOrders();

    if (session.role === 'admin') return NextResponse.json(orders);

    const userOrders = orders.filter((o: any) => o.userId === session.id);
    return NextResponse.json(userOrders);
}
