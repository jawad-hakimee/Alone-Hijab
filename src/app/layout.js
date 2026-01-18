import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { CurrencyProvider } from "@/context/CurrencyContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
    title: "Alone Hijab",
    description: "Premium Hijab E-commerce Store",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${playfair.variable} font-sans bg-background text-secondary`}>
                <CurrencyProvider>
                    <CartProvider>
                        <Navbar />
                        <main className="min-h-screen pt-20">
                            {children}
                        </main>
                        <Footer />
                    </CartProvider>
                </CurrencyProvider>
            </body>
        </html>
    );
}
