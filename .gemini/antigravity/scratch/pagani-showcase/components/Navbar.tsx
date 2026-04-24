'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { clsx } from 'clsx';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-300",
                scrolled ? "bg-pagani-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="text-2xl font-bold tracking-widest text-white font-orbitron">
                PAGANI
            </div>

            <button className="px-6 py-2 text-sm font-bold tracking-widest text-black transition-transform duration-300 bg-pagani-gold hover:scale-105 hover:bg-bright-gold font-rajdhani">
                INQUIRE
            </button>
        </motion.nav>
    );
}
