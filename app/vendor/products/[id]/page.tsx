import { Sidebar } from '@/components/sidebar';
import { Card, CardContent, CardHeader, Button } from '@/components/ui-kit';
import { getProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Package } from 'lucide-react';

export default async function VendorProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getSession();
    if (!session || session.role !== 'vendor') return notFound();

    const products = await getProducts();
    const product = products.find((p: any) => p.id === id && p.vendorId === session.id);
    if (!product) return notFound();

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <Sidebar role="vendor" />
            <div className="flex-1 overflow-y-auto p-8">
                <div className="flex items-center space-x-3 mb-8">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-2xl"><Package className="h-6 w-6" /></div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                        <p className="text-gray-500">View product details. Use edit to update or list status.</p>
                    </div>
                </div>

                <Card className="border-none ring-1 ring-gray-200 max-w-3xl">
                    <CardHeader className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</p>
                            <p className="font-semibold text-gray-900">{product.category}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${product.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
                            {product.status}
                        </span>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-gray-700 leading-relaxed">{product.description}</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Price</p>
                                <p className="text-xl font-black text-gray-900">₹{product.price}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Stock</p>
                                <p className="text-xl font-black text-gray-900">{product.quantity}</p>
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            <Link href={`/vendor/products/${product.id}/edit`}>
                                <Button>Edit</Button>
                            </Link>
                            <Link href="/vendor/products">
                                <Button variant="outline">Back to list</Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
