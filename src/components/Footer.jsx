import { Mail, Linkedin, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <h3 className="font-serif text-2xl tracking-wider">Alone Hijab</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Premium modest fashion for the modern woman. Elevating your style with grace and elegance.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            <a href="mailto:jawadhakimee1401@gmail.com" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                                <Mail className="h-4 w-4" />
                            </a>
                            <a href="https://linkedin.com/in/jawadhakimi" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                                <Linkedin className="h-4 w-4" />
                            </a>
                            <a href="https://wa.me/93770127606" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                                <Phone className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-medium text-sm uppercase tracking-widest mb-6 text-primary">Shop</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="/shop" className="hover:text-primary transition-colors">New Arrivals</a></li>
                            <li><a href="/collections" className="hover:text-primary transition-colors">Collections</a></li>
                            <li><a href="/shop" className="hover:text-primary transition-colors">Hijabs</a></li>
                            <li><a href="/shop" className="hover:text-primary transition-colors">Accessories</a></li>
                        </ul>
                    </div>

                    <div className="md:text-right">
                        <h4 className="font-medium text-sm uppercase tracking-widest mb-6 text-primary">Visit Our Boutique</h4>
                        <div className="space-y-4 text-sm text-gray-400">
                            <p>Experience our collection in person.</p>
                            <div className="flex items-center md:justify-end gap-3">
                                <span className="text-primary font-serif">Address:</span>
                                <p>Golbahar Business Center, Kabul</p>
                            </div>
                            <div className="flex items-center md:justify-end gap-3">
                                <span className="text-primary font-serif">Phone:</span>
                                <p>+93 77 012 7606</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-2">
                    <p>&copy; 2024 Alone Hijab. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Created by <span className="text-primary font-medium">Jawad Hakimi</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
