"use client";

import { motion } from "framer-motion";

const brands = [
    "TOTO",
    "Jacuzzi",
    "Hansgrohe",
    "GRAFF",
    "Americh",
    "Finnleo",
    "Hot Tub Collection",
    "Swimlife Spa"
];

export default function Brands() {
    return (
        <section id="brands" className="py-20 bg-warm-white border-b border-gray-100 overflow-hidden">
            <div className="container mx-auto px-6 mb-12">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center text-xs uppercase tracking-[0.3em] text-gray-400"
                >
                    Trusted Partners
                </motion.p>
            </div>

            <div className="relative w-full overflow-hidden">
                {/* Gradients for smooth fade out at edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-warm-white to-transparent" />
                <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-warm-white to-transparent" />

                <div className="flex w-max animate-scroll hover:pause">
                    {/* Double the list for seamless loop */}
                    {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
                        <div
                            key={`${brand}-${index}`}
                            className="mx-4 md:mx-12 flex items-center justify-center min-w-[120px] md:min-w-[200px]"
                        >
                            <span className="text-2xl md:text-3xl font-serif text-charcoal/40 hover:text-gold transition-colors duration-500 cursor-default whitespace-nowrap">
                                {brand}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
        .pause:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
