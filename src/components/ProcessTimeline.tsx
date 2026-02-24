"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
    const t = useTranslations("Process");
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<SVGPathElement>(null);

    const phases = [
        { id: "sourcing", translateKey: "phases.sourcing" },
        { id: "roasting", translateKey: "phases.roasting" },
        { id: "brewing", translateKey: "phases.brewing" },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background inversion trigger around the 'roasting' phase
            // We animate the CSS variables or just classes of the section
            ScrollTrigger.create({
                trigger: "#phase-roasting",
                start: "top center",
                end: "bottom center",
                scrub: true,
                onEnter: () => {
                    gsap.to(sectionRef.current, {
                        backgroundColor: "#1A1412", // espresso
                        color: "#F8F5F0", // crema
                        duration: 0.8,
                        ease: "power2.inOut"
                    });
                },
                onLeaveBack: () => {
                    gsap.to(sectionRef.current, {
                        backgroundColor: "#F8F5F0", // crema
                        color: "#1A1412", // espresso
                        duration: 0.8,
                        ease: "power2.inOut"
                    });
                }
            });

            // SVG Line Draw Animation
            if (lineRef.current) {
                const length = lineRef.current.getTotalLength();
                gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });

                gsap.to(lineRef.current, {
                    strokeDashoffset: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top center",
                        end: "bottom center",
                        scrub: true,
                    }
                });
            }

            // Parallax text reveal for each phase
            gsap.utils.toArray(".phase-content").forEach((el: any) => {
                gsap.fromTo(el,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        scrollTrigger: {
                            trigger: el,
                            start: "top 80%",
                            end: "top 50%",
                            scrub: 1,
                        }
                    }
                );
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="process"
            className="relative w-full py-32 md:py-48 px-6 transition-colors duration-1000 bg-crema text-espresso"
        >
            <div className="max-w-4xl mx-auto flex flex-col items-center">

                <h2 className="text-4xl md:text-6xl font-playfair rtl:font-messiri font-bold mb-24 md:mb-40 tracking-tight text-center">
                    {t("title")}
                </h2>

                <div ref={containerRef} className="relative w-full flex flex-col items-center">

                    {/* Continuous SVG Line Background */}
                    <div className="absolute top-0 bottom-0 left-12 md:left-1/2 md:-translate-x-1/2 w-4 md:w-8 z-0 pointer-events-none">
                        <svg
                            className="w-full h-full"
                            viewBox="0 0 10 1000"
                            preserveAspectRatio="none"
                            fill="none"
                        >
                            <path
                                ref={lineRef}
                                d="M5,0 Q8,250 5,500 T5,1000"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                className="opacity-30"
                            />
                        </svg>
                    </div>

                    {phases.map((phase, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div
                                key={phase.id}
                                id={`phase-${phase.id}`}
                                className={`relative z-10 w-full flex flex-col md:flex-row items-center justify-between mb-32 last:mb-0`}
                            >

                                {/* Dot */}
                                <div className="absolute left-12 md:left-1/2 w-4 h-4 bg-terracotta rounded-full -translate-x-[6px] md:-translate-x-1/2 shadow-[0_0_15px_rgba(192,92,61,0.5)] phase-dot" />

                                {/* Content */}
                                <div className={`phase-content w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:pr-16 md:text-right text-left' : 'md:pl-16 md:text-left text-left md:ml-auto rtl:md:mr-auto rtl:md:text-right'}`}>
                                    <h3 className="text-2xl md:text-4xl font-inter rtl:font-tajawal font-medium uppercase tracking-widest mb-4 opacity-80">
                                        <span className="text-terracotta text-sm mr-2">{`0${index + 1}`}</span>
                                        {t(`${phase.translateKey}.title`)}
                                    </h3>
                                    <p className="text-lg md:text-xl font-playfair rtl:font-messiri opacity-70 leading-relaxed max-w-sm">
                                        {t(`${phase.translateKey}.desc`)}
                                    </p>
                                </div>

                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
