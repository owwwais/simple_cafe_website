"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

export function Hero() {
    const t = useTranslations("Hero");
    const containerRef = useRef<HTMLDivElement>(null);
    const text1Ref = useRef<HTMLSpanElement>(null);
    const text2Ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        // GSAP Mask Reveal Animation
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.2 });

            tl.fromTo(
                [text1Ref.current, text2Ref.current],
                { y: 150, skewY: 5, opacity: 0 },
                {
                    y: 0,
                    skewY: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: "power4.out",
                    stagger: 0.2,
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-[100dvh] bg-espresso overflow-hidden flex flex-col justify-center items-center"
        >
            {/* Video Background (Placeholder for extreme macro espresso extraction) */}
            <video
                className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none mix-blend-screen mix-blend-lighten"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="https://cdn.pixabay.com/video/2020/05/24/40097-425123984_tiny.mp4" type="video/mp4" />
            </video>

            {/* Gradient Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/40" />

            {/* Hero Typography */}
            <div className="relative z-10 flex flex-col items-center text-crema text-center">
                { /* Part 1 */}
                <div className="overflow-hidden mb-2 sm:mb-4">
                    <span
                        ref={text1Ref}
                        className="block text-xl sm:text-3xl md:text-5xl font-inter rtl:font-tajawal text-crema/80 tracking-widest font-light uppercase"
                    >
                        {t("title_part1")}
                    </span>
                </div>

                { /* Part 2 */}
                <div className="overflow-hidden">
                    <span
                        ref={text2Ref}
                        className="block text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] leading-none font-playfair rtl:font-messiri rtl:font-normal font-bold italic text-crema tracking-tighter"
                    >
                        {t("title_part2")}
                    </span>
                </div>
            </div>

            {/* Explore Ripple Button */}
            <motion.button
                className="absolute bottom-16 sm:bottom-24 z-20 group relative overflow-hidden rounded-full border border-crema/20 bg-transparent px-10 py-4 sm:px-12 backdrop-blur-sm transition-all duration-300 hover:border-crema"
                whileHover="hover"
                whileTap={{ scale: 0.95 }}
            >
                <span className="relative z-10 inline-flex items-center gap-3 text-sm font-medium tracking-widest text-crema font-inter rtl:font-tajawal uppercase">
                    {t("explore")}
                </span>

                {/* Liquid Reveal Background effect */}
                <motion.div
                    className="absolute inset-0 bg-terracotta rounded-full -z-0"
                    initial={{ scale: 0, opacity: 0, y: "100%" }}
                    variants={{
                        hover: { scale: 1.5, opacity: 1, y: 0 }
                    }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    style={{ transformOrigin: "bottom center" }}
                />

                {/* Helper span to catch hover events for Framer Motion children variants */}
                <div className="absolute inset-0 z-0 h-full w-full rounded-full bg-transparent peer" />
            </motion.button>
        </section>
    );
}
