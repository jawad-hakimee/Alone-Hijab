"use client";

import Link from 'next/link';
import { ShoppingBag, Menu, X, Search, User, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { motion, AnimatePresence } from 'framer-motion';
import CurrencySwitcher from './CurrencySwitcher';
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount, isOpen, setIsOpen, cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const { formatPrice } = useCurrency();
    const pathname = usePathname();

    const navClass = (path) =>
        `px-4 py-2 rounded-full text-sm uppercase tracking-wide transition-all duration-300 ${pathname === path
            ? "bg-[#4A5D4A] text-white shadow-md"
            : "text-gray-700 hover:bg-[#4A5D4A] hover:text-white"
        }`;
    return (
        <>
            <div className="bg-primary text-white text-xs py-2 text-center tracking-wider hidden md:block">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                    <span>Free Shipping on Orders Over {formatPrice(100)}</span>
                    <div className="flex gap-6">
                        <a href="https://www.google.com/maps/search/?api=1&query=Golbahar+Business+Center,+Malik+Azghar+Square,+Kabul+1002" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <MapPin className="h-3 w-3" />
                            <span>Golbahar Business Center, Kabul</span>
                        </a>
                        <span className="flex items-center gap-2"><Phone className="h-3 w-3" /> +93 77 012 7606</span>
                    </div>
                </div>
            </div>
            <nav className={`fixed w-full bg-background/80 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-300 ${'top-0 md:top-8'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">

                        {/* Mobile Menu Button */}
                        <div className="flex items-center md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                <Menu className="h-6 w-6 text-secondary" />
                            </button>
                        </div>

                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start">
                            <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-primary">
                                ALONE HIJAB
                            </Link>
                        </div>

                        <div className="hidden md:flex items-center justify-center flex-1">
                            <div className="flex items-center gap-2 bg-white shadow-lg rounded-full px-6 py-3 border border-gray-100">
                                <Link href="/" className={navClass("/")}>
                                    Home
                                </Link>

                                <Link href="/shop" className={navClass("/shop")}>
                                    Hijabs
                                </Link>

                                <Link href="/jewelry" className={navClass("/jewelry")}>
                                    Jewelry
                                </Link>

                                <Link href="/about" className={navClass("/about")}>
                                    About
                                </Link>

                                <Link href="/contact" className={navClass("/contact")}>
                                    Contact
                                </Link>
                            </div>
                        </div>

                        {/* Icons */}
                        <div className="flex items-center space-x-4">
                            <CurrencySwitcher />
                            <button className="hidden md:block hover:text-primary transition-colors">
                                <Search className="h-5 w-5" />
                            </button>
                            <button onClick={() => setIsOpen(true)} className="relative hover:text-primary transition-colors">
                                <ShoppingBag className="h-5 w-5" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Cart Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
                                <h2 className="font-serif text-xl">Shopping Cart</h2>
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {cart.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                                        <ShoppingBag className="h-16 w-16 opacity-20" />
                                        <p>Your cart is empty</p>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="text-primary underline text-sm hover:text-accent transition-colors"
                                        >
                                            Continue Shopping
                                        </button>
                                    </div>
                                ) : (
                                    cart.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="h-24 w-20 relative bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-medium text-secondary">{item.name}</h3>
                                                    <p className="text-sm text-gray-500">{formatPrice(item.price)}</p>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center border border-gray-200 rounded-sm">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="px-2 py-1 hover:bg-gray-50 text-gray-500"
                                                        >-</button>
                                                        <span className="px-2 text-sm text-secondary min-w-[1.5rem] text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="px-2 py-1 hover:bg-gray-50 text-gray-500"
                                                        >+</button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-xs text-red-400 hover:text-red-500 underline"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                                    <div className="flex justify-between mb-4">
                                        <span className="text-sm text-gray-600">Subtotal</span>
                                        <span className="font-medium font-serif text-lg">{formatPrice(cartTotal)}</span>
                                    </div>
                                    <button className="w-full bg-secondary text-white py-4 text-sm uppercase tracking-widest hover:bg-black transition-colors duration-300">
                                        Checkout
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed left-0 top-0 h-full w-[80%] max-w-sm bg-background z-50 shadow-2xl flex flex-col md:hidden"
                        >
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
                                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="font-serif text-xl font-bold tracking-wider text-primary">
                                    ALONE HIJAB
                                </Link>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto py-8 px-6">
                                <nav className="flex flex-col space-y-6">
                                    <Link
                                        href="/"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-lg font-medium tracking-wide hover:text-primary transition-colors flex items-center justify-between"
                                    >
                                        Home
                                        <span className="h-1 w-1 bg-primary rounded-full" />
                                    </Link>
                                    <Link
                                        href="/shop"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-lg font-medium tracking-wide hover:text-primary transition-colors flex items-center justify-between"
                                    >
                                        Hijabs
                                        <span className="h-1 w-1 bg-primary rounded-full" />
                                    </Link>
                                    <Link
                                        href="/jewelry"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-lg font-medium tracking-wide hover:text-primary transition-colors flex items-center justify-between"
                                    >
                                        Jewelry
                                        <span className="h-1 w-1 bg-primary rounded-full" />
                                    </Link>
                                    <Link
                                        href="/about"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-lg font-medium tracking-wide hover:text-primary transition-colors flex items-center justify-between"
                                    >
                                        About
                                        <span className="h-1 w-1 bg-primary rounded-full" />
                                    </Link>
                                    <Link
                                        href="/contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-lg font-medium tracking-wide hover:text-primary transition-colors flex items-center justify-between"
                                    >
                                        Contact
                                        <span className="h-1 w-1 bg-primary rounded-full" />
                                    </Link>
                                </nav>

                                <div className="mt-12 pt-12 border-t border-gray-100">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                                            <MapPin className="h-4 w-4 text-primary" />
                                            <span>Golbahar Business Center, Kabul</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                                            <Phone className="h-4 w-4 text-primary" />
                                            <span>+93 77 012 7606</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
