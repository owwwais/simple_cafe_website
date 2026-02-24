"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";

const BEANS = [
    {
        id: "ethiopia",
        color: "from-pink-500/20 to-orange-400/20",
        stats: { acidity: 90, body: 40, sweetness: 85 },
        span: "col-span-1 md:col-span-2 row-span-2",
    },
    {
        id: "colombia",
        color: "from-amber-700/20 to-yellow-600/20",
        stats: { acidity: 30, body: 70, sweetness: 70 },
        span: "col-span-1 md:col-span-1 row-span-1",
    },
    {
        id: "panama",
        color: "from-teal-400/20 to-emerald-300/20",
        stats: { acidity: 85, body: 30, sweetness: 95 },
        span: "col-span-1 md:col-span-1 row-span-1",
    },
    {
        id: "sumatra",
        color: "from-emerald-900/30 to-stone-700/30",
        stats: { acidity: 20, body: 95, sweetness: 30 },
        span: "col-span-1 md:col-span-2 row-span-1",
    }
];

// Helper to calculate SVG points for radar chart
function getRadarPath(acidity: number, body: number, sweetness: number) {
    const r = 40; // max radius
    const cx = 50;
    const cy = 50;

    // Acidity (Top, -90deg)
    const aR = (acidity / 100) * r;
    const aX = cx;
    const aY = cy - aR;

    // Body (Bottom Right, 30deg)
    const bR = (body / 100) * r;
    const bX = cx + bR * Math.cos(Math.PI / 6);
    const bY = cy + bR * Math.sin(Math.PI / 6);

    // Sweetness (Bottom Left, 150deg)
    const sR = (sweetness / 100) * r;
    const sX = cx + sR * Math.cos(5 * Math.PI / 6);
    const sY = cy + sR * Math.sin(5 * Math.PI / 6);

    return `${aX},${aY} ${bX},${bY} ${sX},${sY}`;
}

export function FlavorMatrix() {
    const t = useTranslations("FlavorMatrix");
    const [hoveredBean, setHoveredBean] = useState<string | null>(null);

    return (
        <section id="tasting" className="relative w-full py-32 px-6 bg-espresso text-crema">
            <div className="max-w-6xl mx-auto flex flex-col items-center">

                <div className="mb-20 text-center">
                    <h2 className="text-4xl md:text-5xl font-playfair rtl:font-messiri font-bold mb-4">
                        {t("title")}
                    </h2>
                </div>

                {/* Bento Grid layout */}
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px]">
                    {BEANS.map((bean) => {
                        const isHovered = hoveredBean === bean.id;
                        const pathPoints = getRadarPath(bean.stats.acidity, bean.stats.body, bean.stats.sweetness);

                        return (
                            <div
                                key={bean.id}
                                className={`relative overflow-hidden rounded-3xl border border-crema/10 bg-black/20 backdrop-blur-md p-8 sm:p-10 transition-transform duration-500 cursor-none flex flex-col justify-between group ${bean.span}`}
                                onMouseEnter={() => setHoveredBean(bean.id)}
                                onMouseLeave={() => setHoveredBean(null)}
                            >
                                {/* Ambient Soft Gradient Background */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${bean.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out`}
                                    style={{ mixBlendMode: 'screen' }}
                                />

                                <div className="relative z-10 flex flex-col items-start h-full max-w-[60%]">
                                    <h3 className="text-2xl md:text-3xl font-playfair rtl:font-messiri font-semibold mb-2">
                                        {t(`beans.${bean.id}.name`)}
                                    </h3>
                                    <p className="text-sm md:text-md opacity-70 font-inter rtl:font-tajawal text-crema/80">
                                        {t(`beans.${bean.id}.notes`)}
                                    </p>
                                </div>

                                {/* Radar Chart SVG mapped to traits */}
                                <div className="absolute right-4 bottom-4 w-32 h-32 md:w-48 md:h-48 opacity-20 group-hover:opacity-100 transition-all duration-700 z-10">
                                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                                        {/* Background Grid */}
                                        <polygon points="50,10 84.6,70 15.4,70" fill="none" stroke="rgba(248,245,240,0.1)" strokeWidth="0.5" />
                                        <polygon points="50,23.3 73.1,63.3 26.9,63.3" fill="none" stroke="rgba(248,245,240,0.1)" strokeWidth="0.5" />
                                        <polygon points="50,36.6 61.5,56.6 38.5,56.6" fill="none" stroke="rgba(248,245,240,0.1)" strokeWidth="0.5" />

                                        {/* Labels */}
                                        <text x="50" y="8" fontSize="4" fill="currentColor" textAnchor="middle" className="font-inter rtl:font-tajawal opacity-50 uppercase tracking-widest">{t("labels.acidity")}</text>
                                        <text x="88" y="75" fontSize="4" fill="currentColor" textAnchor="start" className="font-inter rtl:font-tajawal opacity-50 uppercase tracking-widest">{t("labels.body")}</text>
                                        <text x="12" y="75" fontSize="4" fill="currentColor" textAnchor="end" className="font-inter rtl:font-tajawal opacity-50 uppercase tracking-widest">{t("labels.sweetness")}</text>

                                        {/* Data Polygon */}
                                        <motion.polygon
                                            points={pathPoints}
                                            fill="rgba(248,245,240,0.2)"
                                            stroke="rgba(248,245,240,0.8)"
                                            strokeWidth="1"
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                                            transition={{ type: "spring", stiffness: 60, damping: 15 }}
                                            style={{ transformOrigin: "50px 50px" }}
                                        />
                                    </svg>
                                </div>

                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
