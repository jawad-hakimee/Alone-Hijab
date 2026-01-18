"use client";

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
    return (
        <div className="pt-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl font-serif text-primary mb-4">Contact Us</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    We'd love to hear from you. Visit our boutique or send us a message.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Contact Info */}
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-2xl font-serif text-secondary">Our Boutique</h2>
                        <div className="flex items-start gap-4 text-gray-600">
                            <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                            <p>Golbahar Business Center,<br />Malik Azghar Square,<br />Kabul 1002</p>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600">
                            <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                            <p>+93 77 012 7606</p>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600">
                            <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                            <p>jawadhakimee1401@gmail.com</p>
                        </div>
                        <div className="flex items-start gap-4 text-gray-600">
                            <Clock className="w-6 h-6 text-primary flex-shrink-0" />
                            <div>
                                <p>Mon - Fri: 10:00 AM - 8:00 PM</p>
                                <p>Sat - Sun: 11:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-64 bg-gray-200 w-full rounded-sm overflow-hidden relative group">
                        {/* Map View Link */}
                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=14&size=600x300&sensor=false")' }}></div>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="w-full h-full flex items-center justify-center relative z-10">
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Golbahar+Business+Center,+Malik+Azghar+Square,+Kabul+1002"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-secondary px-6 py-3 text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 shadow-lg"
                            >
                                View on Google Maps
                            </a>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 shadow-sm border border-gray-100 rounded-sm">
                    <h2 className="text-2xl font-serif text-secondary mb-8">Send a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm uppercase tracking-wide text-gray-500 mb-2">First Name</label>
                                <input type="text" className="w-full border border-gray-200 p-3 focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm uppercase tracking-wide text-gray-500 mb-2">Last Name</label>
                                <input type="text" className="w-full border border-gray-200 p-3 focus:outline-none focus:border-primary transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wide text-gray-500 mb-2">Email</label>
                            <input type="email" className="w-full border border-gray-200 p-3 focus:outline-none focus:border-primary transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wide text-gray-500 mb-2">Message</label>
                            <textarea rows="5" className="w-full border border-gray-200 p-3 focus:outline-none focus:border-primary transition-colors"></textarea>
                        </div>
                        <button className="w-full bg-primary text-white py-4 uppercase tracking-widest text-sm hover:bg-secondary transition-colors duration-300">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
