import { motion } from "framer-motion";
import { bio } from "../data/content";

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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="font-[Fraunces] text-xl font-semibold text-ink mb-6">
              Trayectoria
            </h3>
            <div className="relative pl-6 border-l-2 border-stone-300 space-y-8">
              {bio.trayectoria.map((item, i) => (
                <motion.div
                  key={item.año}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-[1.95rem] top-1 w-3 h-3 rounded-full bg-accent border-2 border-light" />
                  <span className="font-[Fraunces] text-accent font-semibold">
                    {item.año}
                  </span>
                  <p className="text-stone-700 mt-1">{item.hito}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
