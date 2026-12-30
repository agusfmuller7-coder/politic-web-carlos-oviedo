import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, MapPin } from "lucide-react";
import { propuestas, ejesTematicos } from "../data/content";

function PropuestaCard({ propuesta, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="border border-stone-200/60 rounded-2xl overflow-hidden bg-stone-50 hover:border-accent/30 transition-colors"
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-6 flex items-start justify-between gap-4"
      >
        <div className="flex-1">
          <span className="text-accent text-xs font-semibold uppercase tracking-wider">
            {propuesta.eje}
          </span>
          <h3 className="font-[Fraunces] text-lg font-bold text-ink mt-1">
            {propuesta.titulo}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 text-stone-500"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-4 border-t border-stone-200 pt-4">
              <div>
                <h4 className="text-sm font-semibold text-accent mb-1">Qué vamos a hacer</h4>
                <p className="text-stone-700 text-sm leading-relaxed">{propuesta.que}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-accent mb-1 flex items-center gap-1.5">
                  <MapPin size={14} /> Impacto en el barrio
                </h4>
                <p className="text-stone-700 text-sm leading-relaxed">{propuesta.impacto}</p>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-stone-600">
                <Clock size={14} className="text-accent" />
                <span>Plazo: <strong className="text-ink">{propuesta.plazo}</strong></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Propuestas() {
  const [eje, setEje] = useState("Todos");
  const [openId, setOpenId] = useState(null);

  const filtradas =
    eje === "Todos" ? propuestas : propuestas.filter((p) => p.eje === eje);

  return (
    <section id="propuestas" className="bg-light py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Mirando adelante
          </span>
          <h2 className="font-[Fraunces] text-4xl md:text-5xl font-bold text-ink mt-3 tracking-tight">
            Propuestas concretas
          </h2>
          <p className="text-stone-600 mt-4 max-w-xl">
            Cada propuesta tiene qué, cómo, dónde y cuándo. Sin promesas vacías.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10">
          {ejesTematicos.map((e) => (
            <button
              key={e}
              onClick={() => { setEje(e); setOpenId(null); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                eje === e
                  ? "bg-accent text-light shadow-lg shadow-accent/20"
                  : "bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <motion.div layout className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtradas.map((p) => (
              <PropuestaCard
                key={p.id}
                propuesta={p}
                isOpen={openId === p.id}
                onToggle={() => setOpenId(openId === p.id ? null : p.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
