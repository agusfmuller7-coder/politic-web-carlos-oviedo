import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { siteConfig } from "../data/content";
import heroPhoto from "../assets/carlos-hero.jpg";

function useParallax(intensity = 0.15) {
  const [offset, setOffset] = useState(0);
  const rafRef = useRef(null);
  const enabledRef = useRef(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      enabledRef.current = false;
      return;
    }
    const isMobile = window.innerWidth < 768;
    const factor = isMobile ? intensity * 0.4 : intensity;

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        setOffset(window.scrollY * factor);
        rafRef.current = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [intensity]);

  return enabledRef.current ? offset : 0;
}

export default function Hero() {
  const parallaxOffset = useParallax(0.35);

  return (
    <section id="inicio" className="relative bg-dark overflow-hidden">
      <div className="relative grid md:grid-cols-[20%_80%] min-h-[640px] md:min-h-[94vh]">
        {/* Columna de texto */}
        <div className="relative z-10 flex items-center px-6 md:px-10 lg:px-12 py-16 md:py-0 order-2 md:order-1">
          <div className="max-w-xs lg:max-w-sm">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-[Fraunces] text-2xl md:text-3xl font-semibold text-white leading-[1.15] tracking-tight mb-3"
            >
              {siteConfig.nombre}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-[Fraunces] italic text-lg md:text-xl text-accent mb-4"
            >
              {siteConfig.slogan}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm md:text-base text-stone-400 mb-7 leading-relaxed"
            >
              {siteConfig.subtitulo}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col gap-3"
            >
              <a
                href="#hechos"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-light font-semibold rounded-xl hover:bg-accent-hover transition-all hover:shadow-lg hover:shadow-accent/20"
              >
                Ver hechos
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#participa"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/15 text-white rounded-xl hover:bg-white/5 transition-all"
              >
                <Users size={16} />
                Sumarme
              </a>
            </motion.div>
          </div>
        </div>

        {/* Columna de foto */}
        <div className="relative order-1 md:order-2 h-[55vh] md:h-auto overflow-hidden">
          <motion.img
            initial={{ opacity: 0, scale: 1.18 }}
            animate={{ opacity: 1, scale: 1.12 }}
            transition={{ duration: 0.9 }}
            src={heroPhoto}
            alt={`${siteConfig.nombre}, ${siteConfig.cargo} de ${siteConfig.localidad}, saludando a un vecino`}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
            style={{
              objectPosition: "50% 38%",
              transform: `translateY(${parallaxOffset}px) scale(1.12)`,
            }}
          />

          {/* Degradado que funde la foto con el panel de texto (solo desktop) */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-dark via-dark/10 to-transparent md:w-1/3" />
        </div>
      </div>

      {/* Degradado inferior difuminado: pasa de toda la sección al color de la siguiente */}
      <div
        className="absolute inset-x-0 bottom-0 h-16 md:h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--color-dark) 70%, var(--color-light) 100%)",
        }}
      />
    </section>
  );
}
