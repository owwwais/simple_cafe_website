"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Globe } from "lucide-react";
import { useParams } from "next/navigation";

const NAV_ITEMS = [
    { key: "roastery", href: "#roastery" },
    { key: "process", href: "#process" },
    { key: "tasting", href: "#tasting" },
    { key: "shop", href: "#shop" },
];

export function Navbar() {
    const t = useTranslations("Navbar");
    const { scrollY } = useScroll();
    const [active, setActive] = useState<string>("roastery");
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const params = useParams();
    const locale = params?.locale as string;

    // Transform background based on scroll
    const background = useTransform(
        scrollY,
        [0, 50],
        ["rgba(248, 245, 240, 0)", "rgba(248, 245, 240, 0.75)"]
    );

    const backdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
    const shadow = useTransform(
        scrollY,
        [0, 50],
        ["0 0px 0px rgba(0,0,0,0)", "0 20px 40px rgba(26,20,18,0.05)"]
    );

    const textColor = useTransform(
        scrollY,
        [0, 50],
        ["rgba(248, 245, 240, 1)", "rgba(26, 20, 18, 1)"]
    );

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    const toggleLocale = () => {
        const nextLocale = locale === "en" ? "ar" : "en";
        router.replace(pathname, { locale: nextLocale });
    };

    return (
        <motion.header
            style={{ background, backdropFilter: backdropBlur, boxShadow: shadow, color: textColor }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full border border-transparent transition-colors duration-500"
            animate={{
                borderColor: isScrolled ? "rgba(26, 20, 18, 0.05)" : "rgba(248, 245, 240, 0.1)",
            }}
        >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mr-8 rtl:mr-0 rtl:ml-8 group">
                <div className="w-6 h-6 rounded-full bg-espresso text-crema flex items-center justify-center font-playfair italic text-xs group-hover:bg-terracotta transition-colors">
                    L
                </div>
                <span className="font-inter font-bold tracking-widest text-sm uppercase hidden sm:block">
                    LUMINA
                </span>
            </Link>

            {/* Nav Links */}
            <nav className="flex items-center gap-1 sm:gap-4 relative">
                {NAV_ITEMS.map((item) => {
                    const isActive = active === item.key;
                    return (
                        <a
                            key={item.key}
                            href={item.href}
                            onClick={() => setActive(item.key)}
                            className="relative px-3 py-2 text-sm font-medium transition-colors hover:text-terracotta"
                        >
                            <span className="relative z-10">{t(item.key)}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute left-1/2 -bottom-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-terracotta"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 30,
                                    }}
                                />
                            )}
                        </a>
                    );
                })}
            </nav>

            {/* Language Toggle */}
            <button
                onClick={toggleLocale}
                className="ml-6 rtl:ml-0 rtl:mr-6 flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 transition-colors"
                aria-label="Toggle Language"
            >
                <Globe size={18} />
            </button>
        </motion.header>
    );
}
