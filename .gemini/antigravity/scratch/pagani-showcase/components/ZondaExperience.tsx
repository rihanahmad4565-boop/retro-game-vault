'use client';

import { MotionValue, useTransform, motion, AnimatePresence } from 'framer-motion';
import { CAR_DATA } from '@/data/carData';
import { useState, useEffect } from 'react';

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // We can also use discrete phases if we want precise control, 
    // but let's use transforms for opacity for smoother transitions if preferred.
    // Or stick to the requirement: phases.

    const [phase, setPhase] = useState<'hero' | 'design' | 'engine'>('hero');

    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            if (latest < 0.33) setPhase('hero');
            else if (latest < 0.66) setPhase('design');
            else setPhase('engine');
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center px-8 md:px-24">
            <AnimatePresence mode="wait">
                {phase === 'hero' && (
                    <motion.div
                        key="hero"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-start space-y-4"
                    >
                        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white font-orbitron">
                            {CAR_DATA.hero.title}
                        </h1>
                        <div className="flex items-center space-x-6">
                            <span className="text-2xl text-[var(--pagani-gold)] font-rajdhani font-semibold">
                                {CAR_DATA.hero.price}
                            </span>
                            <div className="h-px w-24 bg-white/20" />
                            <span className="text-sm tracking-[0.2em] text-white/60 font-rajdhani">
                                LIMITED EDITION
                            </span>
                        </div>
                        <motion.button
                            className="mt-8 px-8 py-3 border border-[var(--pagani-gold)] text-[var(--pagani-gold)] tracking-widest hover:bg-[var(--pagani-gold)] hover:text-black transition-colors duration-300 font-rajdhani pointer-events-auto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {CAR_DATA.hero.cta}
                        </motion.button>
                    </motion.div>
                )}

                {phase === 'design' && (
                    <motion.div
                        key="design"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-start max-w-2xl space-y-6"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold text-white/90 font-orbitron">
                            {CAR_DATA.design.title}
                        </h2>
                        <div className="w-16 h-1 bg-[var(--pagani-gold)]" />
                        <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-rajdhani font-light border-l-2 border-[var(--pagani-gold)] pl-6">
                            {CAR_DATA.design.description}
                        </p>
                    </motion.div>
                )}

                {phase === 'engine' && (
                    <motion.div
                        key="engine"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.8 }}
                        className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 flex flex-col items-end text-right space-y-8"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold text-white/90 font-orbitron">
                            {CAR_DATA.engine.title}
                        </h2>

                        <div className="grid gap-6">
                            {Object.entries(CAR_DATA.engine.specs).map(([key, value]) => (
                                <div key={key} className="flex flex-col items-end">
                                    <span className="text-sm tracking-widest text-[var(--pagani-gold)] uppercase font-rajdhani mb-1">
                                        {key}
                                    </span>
                                    <span className="text-3xl md:text-4xl font-bold text-white font-orbitron">
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Persistent HUD Elements */}
            <div className="absolute bottom-12 left-8 md:left-24 flex items-center space-x-4">
                <div className="w-2 h-2 bg-[var(--pagani-gold)] rounded-full animate-pulse" />
                <span className="text-xs tracking-widest text-white/40 font-rajdhani">
                    SCROLL TO EXPLORE
                </span>
            </div>

            {/* Scroll Progress Indicator */}
            <div className="absolute top-1/2 right-4 h-32 w-0.5 bg-white/10 -translate-y-1/2 hidden md:block">
                <motion.div
                    className="w-full bg-[var(--pagani-gold)]"
                    style={{ height: scrollYProgress, scaleY: scrollYProgress }}
                />
            </div>
        </div>
    );
}
