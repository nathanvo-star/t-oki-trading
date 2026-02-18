"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000); // Extended duration for smoother settling
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} // Cinematic exit
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
                >
                    <div className="relative overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0, scale: 1.15, filter: "blur(15px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            transition={{
                                duration: 1.8,
                                ease: [0.22, 1, 0.36, 1], // "Cinematic" easing
                            }}
                            className="relative z-10"
                        >
                            <img
                                src="/toki_logo_4k_final.png"
                                alt="T. Oki Trading"
                                className="h-[120px] w-auto object-contain"
                            />
                        </motion.div>

                        {/* Layered Shimmer - Slower and wider */}
                        <motion.div
                            initial={{ x: "-150%", opacity: 0 }}
                            animate={{ x: "150%", opacity: 0.4 }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                delay: 0.6,
                                repeat: 0
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/90 to-transparent skew-x-[-20deg] pointer-events-none mix-blend-overlay z-20"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
