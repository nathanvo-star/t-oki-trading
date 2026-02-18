"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "#products" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-sm ${isScrolled ? "py-1" : "py-3"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="relative z-50">
                    {/* Logo Container */}
                    <div className="p-2 transition-all duration-300">
                        <img
                            src="/toki_logo_4k_final.png"
                            alt="T. Oki Trading"
                            className="h-[80px] w-auto object-contain mix-blend-multiply"
                        />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest hover:text-gold transition-colors font-medium text-charcoal"
                            onClick={() => console.log(`Clicked: Navbar - ${link.name}`)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#showroom"
                        className="px-6 py-2 border border-gold bg-gold/10 text-gold hover:bg-gold hover:text-white transition-all duration-300 uppercase text-xs tracking-widest font-bold"
                        onClick={() => console.log("Clicked: Navbar - Visit Showroom")}
                    >
                        Visit Showroom
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden z-50 text-charcoal bg-white/80 p-2 rounded-full backdrop-blur-sm"
                    onClick={() => {
                        console.log("Clicked: Navbar - Mobile Menu Toggle");
                        setIsMobileMenuOpen(!isMobileMenuOpen);
                    }}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col items-center py-8 space-y-6 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-charcoal hover:text-gold transition-colors"
                                onClick={() => {
                                    console.log(`Clicked: Mobile Menu - ${link.name}`);
                                    setIsMobileMenuOpen(false);
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#showroom"
                            className="mt-4 px-8 py-3 bg-gold text-white hover:bg-gold-dark transition-all duration-300 uppercase tracking-widest text-sm font-bold shadow-md"
                            onClick={() => {
                                console.log("Clicked: Mobile Menu - Visit Showroom");
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            Visit Showroom
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
