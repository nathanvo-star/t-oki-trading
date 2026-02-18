"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-warm-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Let's Start Your Project</h2>
                    <p className="text-gray-600 font-light">Send us a message and our team will get back to you shortly.</p>
                </div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-white p-8 md:p-12 shadow-lg border border-gray-100"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div className="flex flex-col">
                            <label htmlFor="name" className="text-xs uppercase tracking-widest text-gray-500 mb-2">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors bg-transparent"
                                placeholder="Your Name"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="phone" className="text-xs uppercase tracking-widest text-gray-500 mb-2">Phone</label>
                            <input
                                type="tel"
                                id="phone"
                                className="border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors bg-transparent"
                                placeholder="(808) 000-0000"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col mb-8">
                        <label htmlFor="email" className="text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors bg-transparent"
                            placeholder="hello@example.com"
                        />
                    </div>

                    <div className="flex flex-col mb-10">
                        <label htmlFor="message" className="text-xs uppercase tracking-widest text-gray-500 mb-2">Message</label>
                        <textarea
                            id="message"
                            rows={4}
                            className="border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors bg-transparent resize-none"
                            placeholder="How can we help you?"
                        ></textarea>
                    </div>

                    <div className="text-center">
                        <button
                            type="submit"
                            className="px-10 py-4 bg-charcoal text-white uppercase tracking-widest text-sm font-bold hover:bg-gold transition-colors duration-300"
                        >
                            Send Message
                        </button>
                    </div>
                </motion.form>
            </div>
        </section>
    );
}
