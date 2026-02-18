"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const categories = [
    {
        title: "Toilets, Faucets & Fixtures",
        description: "The latest designs that add beauty and value to your home",
        image: "/Photos/real-faucets.jpg"
    },
    {
        title: "Kitchen & Outdoor Appliances",
        description: "Top-rated appliances for inside and outside your home",
        image: "/Photos/real-kitchen.jpg"
    },
    {
        title: "Hot Tubs, Swim Spas & Saunas",
        description: "Relaxation and rejuvenation for your lifestyle",
        image: "/Photos/real-hottubs.jpg"
    },
    {
        title: "Natural Stone & Porcelain Tile",
        description: "Gorgeous materials for floors, walls, and beyond",
        image: "/Photos/real-stone.jpg"
    },
    {
        title: "Countertops & Slabs",
        description: "Quartzite, marble, granite, and engineered stone",
        image: "/Photos/stock-countertops.jpg"
    },
    {
        title: "Bathroom Design",
        description: "Complete transformations from concept to completion",
        image: "/Photos/stock-bathroom.jpg"
    }
];

export default function Products() {
    return (
        <section id="products" className="py-32 bg-warm-white">
            <div className="container mx-auto px-6">
                <div className="mb-20 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif text-charcoal mb-4"
                    >
                        Our Collections
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="h-[1px] w-24 bg-gold mx-auto"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative aspect-[4/3] md:aspect-auto h-auto md:h-[400px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src={cat.image}
                                    alt={cat.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Simplified gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                            </div>

                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-xl md:text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">
                                    {cat.title}
                                </h3>
                                <p className="text-white/80 text-sm font-light opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    {cat.description}
                                </p>
                                <div className="mt-4 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700 delay-200" />
                            </div>

                            <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/50 transition-colors duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
