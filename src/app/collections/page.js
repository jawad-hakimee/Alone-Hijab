"use client";

import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Collections() {
    // Reusing the Shop layout
    return (
        <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-serif text-secondary mb-4">Collections</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Explore our curated sets of styles.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
