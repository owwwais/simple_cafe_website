"use client";

import { useTranslations } from "next-intl";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Footer() {
    const t = useTranslations("Footer");
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        // Trigger dissipation animation
        setIsSubmitted(true);

        // Reset after animation
        setTimeout(() => {
            setEmail("");
            setIsSubmitted(false);
        }, 3000);
    };

    // Steam particle effect variants
    const getSteamVariant = (i: number): any => ({
        initial: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 },
        dissipate: {
            opacity: 0,
            y: -60 - Math.random() * 40,
            x: (Math.random() - 0.5) * 40,
            filter: "blur(12px)",
            scale: 1.5 + Math.random(),
            transition: { duration: 1.5 + Math.random() * 1, ease: "easeOut" }
        }
    });

    return (
        <footer className="relative w-full py-24 md:py-32 px-6 bg-[#0f0b0a] text-crema overflow-hidden border-t border-crema/5">
            <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">

                {/* Newsletter Section */}
                <div className="w-full max-w-md relative mb-24">
                    <form onSubmit={handleSubmit} className="relative w-full flex flex-col items-center group">

                        {/* The single glowing line */}
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-crema/20 group-focus-within:bg-terracotta/50 transition-colors duration-500 shadow-[0_0_10px_rgba(248,245,240,0.1)] group-focus-within:shadow-[0_0_15px_rgba(192,92,61,0.4)]" />

                        <div className="relative w-full flex items-center h-16">
                            <AnimatePresence mode="wait">
                                {!isSubmitted ? (
                                    <motion.div
                                        key="input"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                                        className="w-full h-full flex items-center"
                                    >
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder={t("newsletter")}
                                            className="w-full bg-transparent border-none outline-none text-xl md:text-2xl font-playfair rtl:font-messiri text-center placeholder:text-crema/30 italic rtl:not-italic"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="absolute right-0 rtl:right-auto rtl:left-0 text-crema/50 hover:text-terracotta transition-colors duration-300"
                                            aria-label="Submit"
                                        >
                                            <ArrowRight className="rtl:rotate-180" size={24} />
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="steam"
                                        className="absolute inset-0 flex items-center justify-center text-xl md:text-2xl font-playfair rtl:font-messiri italic rtl:not-italic text-terracotta/80"
                                    >
                                        {/* Split text into chunks to dissipate like steam */}
                                        {email.split('').map((char, i) => (
                                            <motion.span
                                                key={i}
                                                custom={i}
                                                variants={getSteamVariant(i)}
                                                initial="initial"
                                                animate="dissipate"
                                                className="inline-block"
                                            >
                                                {char === ' ' ? '\u00A0' : char}
                                            </motion.span>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </form>
                </div>

                {/* Branding & Copyright */}
                <div className="flex flex-col items-center opacity-50">
                    <div className="w-10 h-10 rounded-full border border-crema/20 flex items-center justify-center font-playfair italic mb-6">
                        L
                    </div>
                    <p className="text-xs font-inter rtl:font-tajawal uppercase tracking-widest text-crema/60">
                        &copy; {new Date().getFullYear()} LUMINA ROASTERY. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
