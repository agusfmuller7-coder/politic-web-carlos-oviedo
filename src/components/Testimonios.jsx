import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, User } from "lucide-react";
import { testimonios } from "../data/content";

function AudioPlayer({ src, duracion, isPlaying, onPlay, onPause }) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && src) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying, src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(audio.currentTime);
      }
    };
    const onEnded = () => {
      setProgress(0);
      setCurrentTime(0);
      onPause();
    };
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, [onPause]);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const bar = progressBarRef.current;
    if (!audio || !bar || !audio.duration) return;
    const rect = bar.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    audio.currentTime = (x / rect.width) * audio.duration;
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const hasAudio = !!src;

  return (
    <div className="flex items-center gap-3 mt-4">
      {src && <audio ref={audioRef} src={src} preload="metadata" />}

      <button
        onClick={() => (isPlaying ? onPause() : onPlay())}
        disabled={!hasAudio}
        aria-label={isPlaying ? "Pausar" : "Reproducir"}
        className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
          hasAudio
            ? "bg-accent text-light hover:bg-accent-hover"
            : "bg-stone-200 text-stone-400 cursor-not-allowed"
        }`}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
      </button>

      <div className="flex-1 min-w-0">
        <div
          ref={progressBarRef}
          onClick={hasAudio ? handleSeek : undefined}
          className={`relative h-1.5 rounded-full overflow-hidden ${
            hasAudio ? "bg-stone-200 cursor-pointer" : "bg-stone-200"
          }`}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="absolute inset-y-0 left-0 bg-accent rounded-full transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-stone-500">
          <span>{hasAudio ? formatTime(currentTime) : "0:00"}</span>
          <span>{duracion || "—"}</span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonios() {
  const [playingId, setPlayingId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const scrollToIndex = (index) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, testimonios.length - 1));
    const card = el.children[clamped];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
  };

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

  return (
    <section id="testimonios" className="bg-stone-50 py-24 md:py-32">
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
              Voces del barrio
            </span>
            <h2 className="font-[Fraunces] text-4xl md:text-5xl font-semibold text-ink mt-3 tracking-tight">
              Lo que dicen los vecinos
            </h2>
            <p className="text-stone-600 mt-4 max-w-xl">
              Testimonios reales de quienes viven el cambio en cada barrio de Villa Cura Brochero.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="p-3 rounded-full border border-stone-300 text-stone-500 hover:text-ink hover:border-accent/40 transition-colors"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="p-3 rounded-full border border-stone-300 text-stone-500 hover:text-ink hover:border-accent/40 transition-colors"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] scroll-smooth"
        >
          {testimonios.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="snap-start shrink-0 w-[300px] md:w-[340px] bg-light border border-stone-200/60 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                {t.foto ? (
                  <img
                    src={t.foto}
                    alt={t.nombre}
                    className="w-12 h-12 rounded-full object-cover border-2 border-stone-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                    <User size={20} className="text-stone-500" />
                  </div>
                )}
                <div>
                  <span className="font-semibold text-ink text-sm">{t.nombre}</span>
                  <span className="block text-stone-500 text-xs">{t.barrio}</span>
                </div>
              </div>

              <p className="text-stone-600 text-sm italic leading-relaxed">
                "{t.extracto}"
              </p>

              <AudioPlayer
                src={t.audioSrc}
                duracion={t.duracion}
                isPlaying={playingId === t.id}
                onPlay={() => setPlayingId(t.id)}
                onPause={() => setPlayingId(null)}
              />

              {!t.audioSrc && (
                <p className="text-stone-400 text-[10px] mt-2 text-center">
                  Audio pendiente de carga
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonios.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir al testimonio ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-stone-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
