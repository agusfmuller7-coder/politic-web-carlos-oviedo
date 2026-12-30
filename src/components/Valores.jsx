import { motion } from "framer-motion";
import { Eye, Heart, Zap, Users, Leaf } from "lucide-react";
import { valores } from "../data/content";

const iconMap = { Eye, Heart, Zap, Users, Leaf };

const sizeClasses = {
  grande: "md:col-span-2 md:row-span-2",
  mediano: "md:col-span-1 md:row-span-2",
  pequeño: "md:col-span-1 md:row-span-1",
};

export default function Valores() {
  return (
    <section id="valores" className="bg-light py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Lo que nos guía
          </span>
          <h2 className="font-[Fraunces] text-4xl md:text-5xl font-bold text-ink mt-3 tracking-tight">
            Nuestros valores
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto md:auto-rows-[180px]">
          {valores.map((v, i) => {
            const Icon = iconMap[v.icono];
            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className={`group relative overflow-hidden rounded-2xl bg-stone-50 border border-stone-200/60 p-6 md:p-8 cursor-default shadow-sm hover:shadow-xl hover:shadow-black/5 transition-shadow ${sizeClasses[v.tamaño]}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    {Icon && <Icon size={20} className="text-accent" />}
                  </div>
                  <h3 className="font-[Fraunces] text-xl font-bold text-ink mb-2">
                    {v.titulo}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed flex-1">
                    {v.descripcion}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
