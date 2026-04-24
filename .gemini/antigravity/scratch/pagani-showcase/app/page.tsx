'use client';

import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import ZondaScrollCanvas from '@/components/ZondaScrollCanvas';
import ZondaExperience from '@/components/ZondaExperience';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[var(--pagani-black)] min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/zonda-sequence"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-[var(--pagani-black)] py-24 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-orbitron text-[var(--pagani-gold)] mb-4">SPECIFICATIONS</h3>
            <ul className="space-y-2 text-white/70 font-rajdhani">
              <li>Top Speed: &gt; 350 km/h</li>
              <li>0-100 km/h: 2.7 sec</li>
              <li>Gearbox: Xtrac 6-speed magnesium transversal sequential</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-orbitron text-[var(--pagani-gold)] mb-4">CHASSIS</h3>
            <p className="text-white/70 font-rajdhani leading-relaxed">
              Carbon-titanium monocoque with engine as a semi-stressed member.
              Advanced composite materials ensure maximum rigidity and lightness.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-orbitron text-[var(--pagani-gold)] mb-4">CONTACT</h3>
            <p className="text-white/70 font-rajdhani">
              Pagani Automobili S.p.A.<br />
              Via dell'Artigianato, 5<br />
              41018 San Cesario sul Panaro (MO)<br />
              Italy
            </p>
          </div>
        </div>

        <footer className="mt-24 pt-8 border-t border-white/5 text-center text-white/30 text-sm font-rajdhani">
          © {new Date().getFullYear()} PAGANI AUTOMOBILI. ALL RIGHTS RESERVED.
        </footer>
      </div>
    </main>
  );
}
