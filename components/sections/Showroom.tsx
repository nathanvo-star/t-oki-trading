"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export default function Showroom() {
    return (
        <section id="showroom" className="py-24 bg-charcoal text-white relative overflow-hidden">
            {/* Background Texture Element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal-light opacity-50 transform skew-x-12 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-serif mb-4">Visit Our New Showroom</h2>
                    <div className="h-[1px] w-24 bg-gold mx-auto" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-sm p-10 border border-white/10 flex flex-col justify-center"
                    >
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-gold w-6 h-6 mt-1" />
                                <div>
                                    <h3 className="text-xl font-serif mb-2">Location</h3>
                                    <p className="text-gray-300 font-light">2722 Waiwai Loop<br />Honolulu, HI 96819</p>
                                    <p className="text-gold text-sm mt-2 font-medium">(Nimitz side)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="text-gold w-6 h-6 mt-1" />
                                <div>
                                    <h3 className="text-xl font-serif mb-2">Hours</h3>
                                    <p className="text-gray-300 font-light">Monday – Friday: 8am – 4pm</p>
                                    <p className="text-gray-300 font-light">Saturday: 9am – 3pm</p>
                                    <p className="text-gray-500 font-light text-sm mt-1">Sunday: Closed</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-gold w-6 h-6 mt-1" />
                                <div>
                                    <h3 className="text-xl font-serif mb-2">Contact</h3>
                                    <p className="text-gray-300 font-light text-lg">
                                        <a href="tel:8088342722" className="hover:text-gold transition-colors">(808) 834-2722</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <a
                                href="https://maps.google.com/?q=2722+Waiwai+Loop,+Honolulu,+HI+96819"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-white transition-all uppercase tracking-widest text-sm font-bold"
                            >
                                Get Directions
                            </a>
                        </div>
                    </motion.div>

                    {/* Map Embed (Placeholder for verified Google Embed) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="h-[500px] w-full bg-gray-800 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
                    >
                        {/* Using an iframe to simulate map feel */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3717.068367575296!2d-157.9069352239385!3d21.33292438039785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c006f0a35946fa5%3A0xcfd610b78482f330!2s2722%20Waiwai%20Loop%2C%20Honolulu%2C%20HI%2096819!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
