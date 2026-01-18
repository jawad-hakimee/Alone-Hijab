"use client";

import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function Home() {
    return (
        <div className="space-y-24 pb-24">
            {/* Hero Section */}
            <section className="relative h-[90vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gray-200">
                    <img
                        src="https://png.pngtree.com/thumb_back/fh260/background/20251128/pngtree-young-muslim-woman-wearing-hijab-focused-on-computer-screen-in-classroom-image_20640010.webp"
                        alt="Modish Hero"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10" />
                </div>

                <div className="relative h-full flex items-center justify-center text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-3xl space-y-6"
                    >
                        <h1 className="text-5xl md:text-7xl font-serif text-white tracking-tight mb-4">
                            Elegance in Every <span className="italic">Detail</span>
                        </h1>
                        <p className="text-white/90 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
                            Discover the new collection of premium hijabs designed for the modern modest woman.
                        </p>
                        <div className="pt-8">
                            <Link
                                href="/shop"
                                className="inline-block bg-white text-secondary px-10 py-4 text-sm uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300"
                            >
                                Shop Collection
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Products */}
            {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif text-secondary mb-2">Featured Collection</h2>
                    <p className="text-gray-500 font-light">Handpicked styles from our latest arrivals.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.slice(1, 3).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section> */}

            {/* Categories Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-serif text-secondary mb-12 text-center">Shop by Category</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { name: 'Luxury Chiffon', image: 'https://twinveil.com/cdn/shop/files/IMG-5313.heic?v=1727284696&width=2316', link: '/shop' },
                        { name: 'Premium Jersey', image: 'https://image.made-in-china.com/202f0j00KbVuEAgaCiqN/Black-Modern-Dubai-Saudi-Elegant-Open-Abaya-Niqab-Price-Modest-Clothing-for-Women-Ladies-Kimono-Hijab-Cardigan-Dress.webp', link: '/shop' },
                        { name: 'Silk Collection', image: 'https://www.styleturk.com/image/cache/catalog/Products/Esarp/ES1/KANAV%C4%B0%C3%87E%20DESEN/E%C5%9E31420052-Turkish-Hijab-Style-Turk-Hijab-Turki-Turkish-Moda-800x1001.jpg.webp', link: '/shop' },
                        { name: 'Instant Hijab', image: 'https://www.mumzworld.com/media/cGF0aD0lMkZtZWRpYSUyRmNhdGFsb2clMkZwcm9kdWN0JTJGY2FjaGUlMkZhYmJlODc1NDcxMjYwNTRhMjYwYWIxZGNmMmZhNTBkZSUyRnQlMkZtJTJGdG1jbC01NTczOTU0MS10aGUtbW9kZXN0LWNvbXBhbnktc2hlaWxhLXN1cGVyaW9yLW1hZGluYS1zaWxrLXBlYWNoLXh4bC0xNjgwNTE4MTY1LmpwZyZmaXQ9dW5kZWZpbmVk/The%20Modest%20Company%20-%20Sheila%20Madina%20Silk%20Hijab%20-%20Peach%20-%20XXL.jpeg', link: '/shop' },
                    ].map((cat, idx) => (
                        <Link key={idx} href={cat.link} className="group relative h-96 overflow-hidden block">
                            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="bg-white/90 text-secondary px-8 py-3 text-sm uppercase tracking-widest font-medium">
                                    {cat.name}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Brand Story */}
            <section className="bg-background py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="flex-1">
                            <img
                                src="https://twinveil.com/cdn/shop/files/IMG-5313.heic?v=1727284696&width=2316"
                                alt="Alone Hijab Story"
                                className="w-full aspect-[4/5] object-cover rounded-sm"
                            />
                        </div>
                        <div className="flex-1 space-y-6 text-center md:text-left">
                            <h2 className="text-4xl font-serif text-primary">Our Story</h2>
                            <p className="text-gray-600 leading-relaxed font-light text-lg">
                                At Alone Hijab, we believe that modesty is the ultimate sophistication. Founded with a passion for quality and design, our mission is to empower women to feel confident, elegant, and comfortable in their own skin.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-light text-lg">
                                Each piece in our collection is carefully curated, ensuring the finest fabrics and timeless styles that transcend trends.
                            </p>
                            <Link href="/about" className="inline-block border-b border-primary text-primary pb-1 hover:text-accent hover:border-accent transition-colors">
                                Read More About Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features/Values */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <div className="space-y-4 p-8 border border-gray-100 bg-white shadow-sm">
                        <h3 className="font-serif text-xl text-primary">Premium Quality</h3>
                        <p className="text-gray-500 text-sm">We source only the finest fabrics from around the world to ensure durability and comfort.</p>
                    </div>
                    <div className="space-y-4 p-8 border border-gray-100 bg-white shadow-sm">
                        <h3 className="font-serif text-xl text-primary">Fast Delivery in Kabul</h3>
                        <p className="text-gray-500 text-sm">Enjoy quick and reliable shipping directly to your doorstep within Kabul city.</p>
                    </div>
                    <div className="space-y-4 p-8 border border-gray-100 bg-white shadow-sm">
                        <h3 className="font-serif text-xl text-primary">Exceptional Support</h3>
                        <p className="text-gray-500 text-sm">Our dedicated team is here to assist you with any questions or styling advice.</p>
                    </div>
                </div>
            </section>

            {/* Marquee/Statement Section */}
            <section className="bg-primary/10 py-24">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="font-serif text-3xl md:text-4xl italic text-secondary leading-snug">
                        "Modesty is not just about what you wear, it's about how you carry yourself with grace and confidence."
                    </h2>
                </div>
            </section>
        </div>
    );
}
