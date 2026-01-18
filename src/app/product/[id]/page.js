"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import ProductCard from '@/components/ProductCard';

export default function ProductDetail() {
    const params = useParams();
    const { addToCart } = useCart();
    const { formatPrice } = useCurrency();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        // Simulate data fetching
        const id = parseInt(params.id);
        const found = products.find(p => p.id === id);
        setProduct(found);
        setLoading(false);
    }, [params.id]);

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="h-screen flex items-center justify-center">Product not found</div>;

    const handleAddToCart = () => {
        // Add quantity times
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

    return (
        <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Product Section */}
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-32">

                {/* Images */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex-1 bg-gray-100 aspect-[3/4] lg:aspect-square relative overflow-hidden"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex-1 space-y-8"
                >
                    <div>
                        <h1 className="text-4xl font-serif text-secondary mb-2">{product.name}</h1>
                        <p className="text-2xl text-gray-500 font-light">{formatPrice(product.price)}</p>
                    </div>

                    <div className="prose prose-sm text-gray-500">
                        <p>{product.description}</p>
                        <p className="mt-4">
                            Handcrafted with care, this piece from the Alone Hijab collection embodies elegance and versatility.
                            Perfect for any occasion, it provides breathable comfort while maintaining a sophisticated drape.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="space-y-6 pt-8 border-t border-gray-100">
                        <div className="flex items-center space-x-6">
                            <span className="text-sm font-medium uppercase tracking-wide text-gray-500">Quantity</span>
                            <div className="flex items-center border border-gray-200">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-3 hover:bg-gray-50 transition-colors"
                                ><Minus className="h-4 w-4" /></button>
                                <span className="w-12 text-center text-secondary">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-3 hover:bg-gray-50 transition-colors"
                                ><Plus className="h-4 w-4" /></button>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-secondary text-white py-4 px-8 uppercase tracking-widest text-sm hover:bg-black transition-colors flex items-center justify-center gap-2"
                            >
                                <ShoppingBag className="h-4 w-4" />
                                Add to Cart
                            </button>
                        </div>
                    </div>

                    {/* Additional Details */}
                    <div className="space-y-4 pt-8 text-sm text-gray-500">
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>Fabric</span>
                            <span className="text-secondary">{product.category}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>Care</span>
                            <span className="text-secondary">Hand wash only</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>Shipping</span>
                            <span className="text-secondary">Free shipping over $100</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Related Products */}
            <div>
                <h2 className="text-2xl font-serif text-secondary mb-8">You May Also Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {relatedProducts.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </div>
        </div>
    );
}
