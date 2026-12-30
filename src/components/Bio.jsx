import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { bio } from "../data/content";

function AnimatedTimeline({ items }) {
  const timelineRef = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setLineHeight(100);
      setVisibleItems(new Set(items.map((_, i) => i)));
      return;
    }

    const observers = [];

    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const rect = timeline.getBoundingClientRect();
          const viewportBottom = window.innerHeight;
          const visiblePortion = Math.min(viewportBottom - rect.top, rect.height);
          const pct = Math.max(0, Math.min((visiblePortion / rect.height) * 100, 100));
          setLineHeight(pct);
        });
      },
      { threshold: Array.from({ length: 20 }, (_, i) => i / 19) }
    );
    lineObserver.observe(timeline);
    observers.push(lineObserver);

    const onScroll = () => {
      const rect = timeline.getBoundingClientRect();
      const viewportBottom = window.innerHeight;
      const visiblePortion = Math.min(viewportBottom - rect.top, rect.height);
      const pct = Math.max(0, Math.min((visiblePortion / rect.height) * 100, 100));
      setLineHeight(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const nodes = timeline.querySelectorAll("[data-timeline-item]");
    nodes.forEach((node) => {
      const itemObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const idx = parseInt(node.dataset.timelineItem, 10);
            setVisibleItems((prev) => new Set([...prev, idx]));
            itemObserver.unobserve(node);
          }
        },
        { threshold: 0.3 }
      );
      itemObserver.observe(node);
      observers.push(itemObserver);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <div ref={timelineRef} className="relative pl-8 md:pl-10">
      {/* Línea de fondo */}
      <div className="absolute left-3 md:left-4 top-0 bottom-0 w-px bg-stone-300" />
      {/* Línea animada que se dibuja */}
      <div
        className="absolute left-3 md:left-4 top-0 w-px bg-accent transition-[height] duration-300 ease-out"
        style={{ height: `${lineHeight}%` }}
      />

      <div className="space-y-10">
        {items.map((item, i) => {
          const isVisible = visibleItems.has(i);
          return (
            <div
              key={item.año}
              data-timeline-item={i}
              className="relative transition-all duration-700 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Nodo */}
              <span
                className="absolute -left-[1.35rem] md:-left-[1.6rem] top-1 w-3.5 h-3.5 rounded-full border-[3px] border-light transition-all duration-500"
                style={{
                  backgroundColor: isVisible ? "var(--color-accent)" : "var(--color-muted)",
                  boxShadow: isVisible ? "0 0 0 4px rgba(209,72,58,0.15)" : "none",
                }}
              />
              <div className="bg-stone-50 border border-stone-200/60 rounded-xl px-4 py-3">
                <span className="font-[Fraunces] text-accent font-semibold text-lg">
                  {item.año}
                </span>
                <p className="text-stone-700 mt-1 leading-relaxed">{item.hito}</p>
                {item.descripcion && (
                  <p className="text-stone-500 text-sm mt-1">{item.descripcion}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Bio() {
  return (
    <section id="quien-es" className="bg-light py-24 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">
              {bio.epigrafe}
            </span>
            <h2 className="font-[Fraunces] text-3xl md:text-4xl font-semibold text-ink mt-3 mb-6 tracking-tight leading-tight">
              {bio.titulo}
            </h2>
            {bio.parrafos.map((p, i) => (
              <p key={i} className="text-stone-600 leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </motion.div>

          <div>
            <h3 className="font-[Fraunces] text-xl font-semibold text-ink mb-8">
              Trayectoria
            </h3>
            <AnimatedTimeline items={bio.trayectoria} />
          </div>
        </div>
      </div>
    </section>
  );
}
