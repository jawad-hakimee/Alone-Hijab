import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function ProductCard({ product }) {
    const [isHovered, setIsHovered] = useState(false);
    const { addToCart } = useCart();
    const { formatPrice } = useCurrency();


    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Quick Add Overlay */}
                <div className={`absolute bottom-4 right-4 transition-all duration-300 transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-black hover:text-white transition-colors"
                    >
                        <Plus className="h-5 w-5" />
                    </button>
                </div>
            </Link>

            <div className="mt-4 space-y-1">
                <h3 className="text-secondary font-medium text-lg leading-tight group-hover:underline decoration-1 underline-offset-4">
                    <Link href={`/product/${product.id}`}>
                        {product.name}
                    </Link>
                </h3>
                <p className="text-gray-500 text-sm font-medium">
                    {formatPrice(product.price)}
                </p>
            </div>
        </motion.div>
    );
}
