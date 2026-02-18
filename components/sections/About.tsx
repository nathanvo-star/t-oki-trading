"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
    { label: "Years of Excellence", value: "44+" },
    { label: "Happy Customers", value: "10k+" },
    { label: "Premium Brands", value: "50+" },
];

export default function About() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative h-[600px]"
                    >
                        <div className="absolute inset-0 bg-gold/10 transform translate-x-4 translate-y-4" />
                        <Image
                            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop"
                            alt="T. Oki Showroom Interior"
                            fill
                            className="object-cover relative z-10 shadow-xl"
                        />
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6 leading-tight">
                            A Legacy of <br />
                            <span className="text-gold">Excellence Since 1981</span>
                        </h2>

                        <p className="text-gray-600 mb-6 text-lg font-light leading-relaxed">
                            For over four decades, T. Oki Trading has been Hawaii's premier destination for luxury home improvement. As a family-owned business, we pride ourselves on bringing the world's finest brands to the islands.
                        </p>

                        <p className="text-gray-600 mb-10 text-lg font-light leading-relaxed">
                            We serve homeowners, contractors, architects, and designers with expert guidance and a commitment to quality. Our price-matching program ensures you receive the best value without compromising on luxury.
                        </p>

                        <div className="grid grid-cols-3 gap-2 md:gap-8 py-8 border-t border-gray-100">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center lg:text-left">
                                    <h3 className="text-xl md:text-3xl font-serif text-gold mb-1">{stat.value}</h3>
                                    <p className="text-[10px] md:text-xs uppercase tracking-wider text-gray-400">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
