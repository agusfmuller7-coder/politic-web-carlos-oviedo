import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, MapPin, Calendar, DollarSign, Image as ImageIcon } from "lucide-react";
import { hechos } from "../data/content";
import BeforeAfterSlider from "./BeforeAfterSlider";

function HechoModal({ hecho, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-light border border-stone-200 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stone-200/60 hover:bg-stone-200 text-stone-600 hover:text-ink transition-colors"
        >
          <X size={18} />
        </button>

        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
            hecho.estado === "Finalizada"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {hecho.estado}
        </span>

        <h3 className="font-[Fraunces] text-2xl font-semibold text-ink mb-2">
          {hecho.titulo}
        </h3>

        <div className="flex flex-wrap gap-4 text-sm text-stone-600 mb-6">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-accent" /> {hecho.barrio}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-accent" /> {hecho.fecha}
          </span>
          <span className="flex items-center gap-1.5">
            <DollarSign size={14} className="text-accent" /> {hecho.inversion}
          </span>
        </div>

        {hecho.imgAntes && hecho.imgDespues ? (
          <div className="mb-6">
            <BeforeAfterSlider
              imgAntes={hecho.imgAntes}
              imgDespues={hecho.imgDespues}
              alt={hecho.titulo}
            />
          </div>
        ) : (
          <div className="w-full h-48 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center mb-6">
            <span className="text-stone-500 text-sm">Foto de la obra</span>
          </div>
        )}

        <p className="text-stone-700 leading-relaxed">{hecho.detalle}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Hechos() {
  const [selected, setSelected] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef(null);
  const dragRef = useRef({ startX: 0, startScroll: 0, moved: false });
  const activeIndexRef = useRef(0);
  const directionRef = useRef(1);

  const scrollToIndex = (index) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, hechos.length - 1));
    const card = el.children[clamped];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
    activeIndexRef.current = clamped;
  };

  useEffect(() => {
    if (isPaused || isDragging || selected) return;
    let timeoutId;

    const tick = () => {
      const current = activeIndexRef.current;
      const next = current + directionRef.current;

      if (next < 0 || next > hechos.length - 1) {
        timeoutId = setTimeout(() => {
          directionRef.current *= -1;
          scrollToIndex(current + directionRef.current);
          timeoutId = setTimeout(tick, 1000);
        }, 1000);
      } else {
        scrollToIndex(next);
        timeoutId = setTimeout(tick, 1000);
      }
    };

    timeoutId = setTimeout(tick, 1000);
    return () => clearTimeout(timeoutId);
  }, [isPaused, isDragging, selected]);

  const syncActiveFromScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    let closest = 0;
    let closestDist = Infinity;
    Array.from(el.children).forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - el.offsetLeft - el.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    activeIndexRef.current = closest;
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncActiveFromScroll);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [syncActiveFromScroll]);

  const handlePointerDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragRef.current = { startX: e.clientX, startScroll: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const el = scrollRef.current;
    if (!el || !isDragging) return;
    const delta = e.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 4) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.startScroll - delta;
  };

  const endDrag = () => setIsDragging(false);

  const handleCardClick = (e, h) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      dragRef.current.moved = false;
      return;
    }
    setSelected(h);
  };

  return (
    <section id="hechos" className="bg-light py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">
              Gestión concreta
            </span>
            <h2 className="font-[Fraunces] text-4xl md:text-5xl font-semibold text-ink mt-3 tracking-tight">
              Hechos que hablan
            </h2>
            <p className="text-stone-600 mt-4 max-w-xl">
              No prometemos: mostramos. Cada obra tiene nombre, barrio, fecha e inversión. Arrastrá para recorrerlas.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="p-3 rounded-full border border-stone-300 text-stone-500 hover:text-ink hover:border-accent/40 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="p-3 rounded-full border border-stone-300 text-stone-500 hover:text-ink hover:border-accent/40 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        <div
          ref={scrollRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] ${
            isDragging ? "cursor-grabbing scroll-auto select-none" : "cursor-grab scroll-smooth"
          }`}
        >
          {hechos.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={(e) => handleCardClick(e, h)}
              className="group text-left snap-start shrink-0 w-[280px] md:w-[320px] bg-stone-50 border border-stone-200/60 rounded-2xl p-6 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all cursor-pointer"
            >
              {h.imgAntes && h.imgDespues ? (
                <div className="mb-4 pointer-events-none">
                  <div className="relative w-full h-36 rounded-xl overflow-hidden">
                    <img src={h.imgDespues} alt={h.titulo} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-ink/60 text-white text-[10px] font-semibold uppercase tracking-wider">
                      Antes / Después
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-36 rounded-xl bg-stone-100 flex items-center justify-center mb-4 pointer-events-none">
                  <ImageIcon size={28} strokeWidth={1.3} className="text-stone-400" />
                </div>
              )}
              <span className="text-accent text-xs font-semibold uppercase tracking-wider pointer-events-none">
                {h.categoria}
              </span>
              <h3 className="font-[Fraunces] text-lg font-semibold text-ink mt-1 mb-2 leading-tight pointer-events-none">
                {h.titulo}
              </h3>
              <p className="text-stone-600 text-sm line-clamp-2 pointer-events-none">{h.resumen}</p>
              <div className="flex items-center justify-between mt-4 text-xs text-stone-500 pointer-events-none">
                <span>{h.barrio}</span>
                <span
                  className={`px-2 py-0.5 rounded-full ${
                    h.estado === "Finalizada"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {h.estado}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {hechos.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir al hecho ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-stone-300"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <HechoModal hecho={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
