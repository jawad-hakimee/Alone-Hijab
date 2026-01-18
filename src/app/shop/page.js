"use client";

import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Shop() {
    // Filter out jewelry products - only show hijabs
    const hijabProducts = products.filter(p => !p.productType || p.productType !== "Jewelry");

    return (
        <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl font-serif text-secondary mb-4">Alone Hijab Collection</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Browse our complete collection of premium modest wear, crafted with care and elegance.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {hijabProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
