"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);

    return (
        <section className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center">
            {/* Parallax Background */}
            <motion.div
                className="absolute inset-0 z-0 bg-gray-200"
                style={{ y }}
            >
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop')",
                        filter: "brightness(0.8)"
                    }}
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="mb-6"
                >
                    <h2 className="text-sm md:text-base font-sans uppercase tracking-[0.2em] mb-4 text-gold-light">
                        Est. 1981
                    </h2>
                    <h1 className="text-3xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-6 text-balance shadow-black drop-shadow-lg">
                        Hawaii's Premier <br />
                        <span className="italic">Home Improvement</span> Showroom
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 text-white/90"
                >
                    Premium brands. Expert guidance. Transforming Hawaii's homes for over 44 years.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="flex flex-col md:flex-row gap-4 justify-center items-center"
                >
                    <a
                        href="#showroom"
                        className="px-8 py-4 bg-gold text-white uppercase tracking-widest text-sm font-bold hover:bg-gold-dark transition-colors min-w-[200px] w-full md:w-auto"
                        onClick={() => console.log("Clicked: Hero - Explore Showroom")}
                    >
                        Explore Showroom
                    </a>
                    <a
                        href="tel:8088342722"
                        className="px-8 py-4 border border-white text-white uppercase tracking-widest text-sm font-bold hover:bg-white hover:text-charcoal transition-colors min-w-[200px] w-full md:w-auto"
                        onClick={() => console.log("Clicked: Hero - Call Button")}
                    >
                        Call (808) 834-2722
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                    <ArrowDown className="text-white/70 w-8 h-8" strokeWidth={1} />
                </motion.div>
            </motion.div>
        </section>
    );
}
