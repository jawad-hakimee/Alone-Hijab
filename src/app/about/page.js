"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function About() {
    return (
        <div className="pt-12 pb-24">
            {/* Hero Section */}
            <section className="relative h-[60vh] w-full overflow-hidden bg-gray-200">
                <img
                    src="https://twinveil.com/cdn/shop/files/IMG-5313.heic?v=1727284696&width=2316"
                    alt="About Alone Hijab"
                    className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif text-white text-center"
                    >
                        Our Story
                    </motion.h1>
                </div>
            </section>

            {/* About Content */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-3xl font-serif text-primary">Welcome to Alone Hijab</h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            At Alone Hijab, we believe that modesty is the ultimate sophistication. Founded with a passion for quality and design, our mission is to empower women to feel confident, elegant, and comfortable in their own skin.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Each piece in our collection is carefully curated, ensuring the finest fabrics and timeless styles that transcend trends. From traditional hijabs to handcrafted Alone jewelry, we celebrate diversity and craftsmanship.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-serif text-primary">Our Collections</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <h3 className="text-xl font-medium text-secondary">Modest Wear</h3>
                                <p className="text-gray-600">
                                    Our hijab collection features premium fabrics from around the world - Turkish silk, Egyptian cotton, Kuwaiti modal, and more. Each piece is selected for its quality, comfort, and timeless elegance.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-medium text-secondary">Alone Jewelry</h3>
                                <p className="text-gray-600">
                                    Inspired by heritage and craftsmanship, our jewelry collection features handcrafted rings, pendants, and bracelets. Each piece tells a story of elegance and strength.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-serif text-primary">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="p-6 border border-gray-200 rounded-sm">
                                <h3 className="text-lg font-medium text-secondary mb-2">Quality First</h3>
                                <p className="text-gray-600 text-sm">
                                    We source only the finest materials and work with skilled artisans to ensure every product meets our high standards.
                                </p>
                            </div>
                            <div className="p-6 border border-gray-200 rounded-sm">
                                <h3 className="text-lg font-medium text-secondary mb-2">Cultural Heritage</h3>
                                <p className="text-gray-600 text-sm">
                                    We honor traditional craftsmanship while embracing modern design, celebrating diverse cultural expressions.
                                </p>
                            </div>
                            <div className="p-6 border border-gray-200 rounded-sm">
                                <h3 className="text-lg font-medium text-secondary mb-2">Customer Care</h3>
                                <p className="text-gray-600 text-sm">
                                    Your satisfaction is our priority. We're here to assist with styling advice and ensure a seamless shopping experience.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-8">
                        <h2 className="text-3xl font-serif text-primary">Visit Us</h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Located in the heart of Kabul at Golbahar Business Center, we welcome you to experience our collections in person. Our team is ready to help you find the perfect pieces that reflect your style and values.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <Link
                                href="/shop"
                                className="inline-block bg-primary text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-secondary transition-colors"
                            >
                                Shop Hijabs
                            </Link>
                            <Link
                                href="/jewelry"
                                className="inline-block border border-primary text-primary px-8 py-3 text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-colors"
                            >
                                Shop Jewelry
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
