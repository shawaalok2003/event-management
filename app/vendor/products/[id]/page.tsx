import { getProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';

export default async function VendorProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getSession();
    if (!session || session.role !== 'vendor') return redirect('/login');

    const products = await getProducts();
    const product = products.find((p: any) => p.id === id && p.vendorId === session.id);
    if (!product) return notFound();

    return (
        <div className="min-h-screen bg-gray-300">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 py-4">
                <Link href="/vendor/dashboard" className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors">Home</Link>
                <span className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold border-2 border-green-500">Item Details</span>
                <form action="/api/auth/logout" method="POST"><button type="submit" className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-red-50 hover:border-red-400 transition-colors">LogOut</button></form>
            </div>

            {/* Product Card */}
            <div className="px-8">
                <div className="bg-white rounded-md border-2 border-green-500 p-6 max-w-3xl mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-xl font-bold text-gray-900">{product.name}</h1>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${product.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
                            {product.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">Category</p>
                            <p className="font-semibold text-gray-900">{product.category}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">Price</p>
                            <p className="text-xl font-black text-gray-900">₹{product.price}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">Stock</p>
                            <p className="text-xl font-black text-gray-900">{product.quantity}</p>
                        </div>
                    </div>

                    <div className="mb-6">
                        <p className="text-xs font-bold text-gray-500 uppercase mb-1">Description</p>
                        <p className="text-gray-700 leading-relaxed">{product.description}</p>
                    </div>

                    <div className="flex space-x-3">
                        <Link href={`/vendor/products/${product.id}/edit`} className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors border-2 border-green-500">Edit</Link>
                        <Link href="/vendor/products" className="px-6 py-2 bg-white border-2 border-green-500 rounded-md text-sm font-semibold text-gray-700 hover:bg-green-50 transition-colors">Back to list</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
