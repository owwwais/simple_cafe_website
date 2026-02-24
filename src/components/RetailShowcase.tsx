"use client";

import { useTranslations } from "next-intl";
import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, RoundedBox, Float, ContactShadows, Text } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

// 3D Bag Component
function CoffeeBag({ isSealed, label }: { isSealed: boolean; label: string }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Simulate the vacuum seal mechanical morphing
            const targetZ = isSealed ? 0.7 : 1.0;
            meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetZ, delta * 3);

            const targetY = isSealed ? 0.95 : 1.0;
            meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetY, delta * 3);
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <group>
                {/* Main Bag Body */}
                <RoundedBox ref={meshRef} args={[2.5, 4, 1.2]} radius={0.1} smoothness={4}>
                    <meshStandardMaterial
                        color="#1A1412"
                        roughness={0.8}
                        metalness={0.1}
                    />
                </RoundedBox>

                {/* Bag Label */}
                <mesh position={[0, -0.2, 0.61]}>
                    <planeGeometry args={[1.6, 2]} />
                    <meshStandardMaterial color="#F8F5F0" />
                </mesh>

                {/* Label Text */}
                <Text
                    position={[0, 0.4, 0.62]}
                    fontSize={0.2}
                    color="#1A1412"
                    anchorX="center"
                    anchorY="middle"
                >
                    LUMINA
                </Text>

                <Text
                    position={[0, 0, 0.62]}
                    fontSize={0.15}
                    color="#C05C3D"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>

                <Text
                    position={[0, -0.5, 0.62]}
                    fontSize={0.1}
                    color="#1A1412"
                    anchorX="center"
                    anchorY="middle"
                    maxWidth={1.2}
                    textAlign="center"
                >
                    250g
                </Text>

            </group>
        </Float>
    );
}

export function RetailShowcase() {
    const t = useTranslations("Retail");
    const options = ["whole", "espresso", "filter"];

    const [selectedOption, setSelectedOption] = useState("whole");
    const [isSealed, setIsSealed] = useState(false);

    const handleSelect = (opt: string) => {
        if (opt === selectedOption) return;

        // Trigger vacuum seal mechanical effect
        setIsSealed(true);
        setSelectedOption(opt);

        // Relax the seal after a short moment
        setTimeout(() => {
            setIsSealed(false);
        }, 600);
    };

    return (
        <section id="shop" className="relative w-full min-h-[100dvh] py-32 px-6 bg-crema text-espresso overflow-hidden flex flex-col md:flex-row items-center">

            {/* 3D Canvas Side */}
            <div className="w-full md:w-1/2 h-[50dvh] md:h-[80dvh] relative cursor-grab active:cursor-grabbing">
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
                    <directionalLight position={[-5, 5, -5]} intensity={0.5} />

                    <Suspense fallback={null}>
                        <CoffeeBag isSealed={isSealed} label={t(`options.${selectedOption}`)} />
                    </Suspense>

                    <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#1A1412" />
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                        autoRotate
                        autoRotateSpeed={0.5}
                    />
                </Canvas>
            </div>

            {/* Info Side */}
            <div className="w-full md:w-1/2 flex flex-col items-start md:pl-16 rtl:md:pr-16 rtl:md:pl-0 mt-12 md:mt-0 z-10">
                <h2 className="text-4xl md:text-6xl font-playfair rtl:font-messiri font-bold mb-6 tracking-tight">
                    {t("title")}
                </h2>

                <p className="text-2xl font-inter rtl:font-tajawal mb-12 opacity-80 border-b border-espresso/10 pb-4 inline-block">
                    {t("price")}
                </p>

                {/* Options */}
                <div className="flex flex-col gap-4 mb-12 w-full max-w-sm">
                    {options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => handleSelect(opt)}
                            className={`relative py-4 px-6 text-left rtl:text-right border transition-all duration-300 rounded-xl overflow-hidden group ${selectedOption === opt
                                ? "border-terracotta text-terracotta bg-terracotta/5 shadow-[0_5px_15px_rgba(192,92,61,0.15)]"
                                : "border-espresso/20 text-espresso hover:border-espresso"
                                }`}
                        >
                            <span className="relative z-10 font-inter rtl:font-tajawal font-medium text-lg uppercase tracking-wider">
                                {t(`options.${opt}`)}
                            </span>

                            {selectedOption === opt && (
                                <motion.div
                                    layoutId="retail-active-option"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-terracotta"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Add to Cart Button */}
                <motion.button
                    className="relative overflow-hidden rounded-full bg-espresso text-crema px-12 py-5 group"
                    whileHover="hover"
                    whileTap={{ scale: 0.95 }}
                >
                    <span className="relative z-10 font-inter rtl:font-tajawal uppercase tracking-widest text-sm font-bold">
                        {t("addToCart")}
                    </span>
                    <motion.div
                        className="absolute inset-0 bg-terracotta -z-0"
                        initial={{ scale: 0, opacity: 0, y: "100%" }}
                        variants={{ hover: { scale: 1.5, opacity: 1, y: 0 } }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        style={{ transformOrigin: "bottom center" }}
                    />
                </motion.button>
            </div>

        </section>
    );
}
