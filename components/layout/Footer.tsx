"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-charcoal text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
                    {/* Logo / Brand */}
                    <div className="text-center md:text-left">
                        <div className="mb-6">
                            <img
                                src="/toki_logo_4k_final.png"
                                alt="T. Oki Trading"
                                className="h-[60px] w-auto filter invert grayscale contrast-200 mix-blend-screen"
                            />
                        </div>
                        <p className="text-gray-400 text-sm max-w-xs font-light">
                            Hawaii's premier home improvement showroom serving the islands with luxury brands since 1981.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-gold font-serif text-lg mb-6">Explore</h3>
                        <ul className="space-y-4 text-sm text-gray-400 font-light">
                            <li><Link href="#products" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Our Collections")}>Our Collections</Link></li>
                            <li><Link href="#about" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Our Heritage")}>Our Heritage</Link></li>
                            <li><Link href="#showroom" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Visit Showroom")}>Visit Showroom</Link></li>
                            <li><Link href="#contact" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Contact Us")}>Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-gold font-serif text-lg mb-6">Contact</h3>
                        <ul className="space-y-4 text-sm text-gray-400 font-light">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="mt-1 text-gold" />
                                <span>
                                    725 Kapiolani Blvd, Suite C-110<br />
                                    Honolulu, HI 96813
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-gold" />
                                <a href="tel:+18085939333" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Phone Link")}>(808) 593-9333</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-gold" />
                                <a href="mailto:info@tokitrading.com" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Email Link")}>info@tokitrading.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal / Social */}
                    <div>
                        <h3 className="text-gold font-serif text-lg mb-6">Follow Us</h3>
                        <div className="flex gap-4 text-gray-400 mb-8">
                            <a href="#" className="hover:text-white transition-colors" onClick={() => console.log("Clicked: Footer - Instagram")}><Instagram size={20} /></a>
                        </div>
                        <p className="text-xs text-gray-600">
                            &copy; {new Date().getFullYear()} T. Oki Trading.<br />All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
