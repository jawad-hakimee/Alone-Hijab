"use client";

import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Jewelry() {
    // Filter only jewelry products
    const jewelryProducts = products.filter(p => p.productType === "Jewelry");

    return (
        <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl font-serif text-secondary mb-4">Alone Jewelry Collection</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Handcrafted premium jewelry inspired by elegance and strength. Each piece tells a story of craftsmanship and quality.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {jewelryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
