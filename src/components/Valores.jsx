import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { Eye, Heart, Zap, Users, Leaf } from "lucide-react";
import { valores } from "../data/content";

const iconMap = { Eye, Heart, Zap, Users, Leaf };

function ValorCard({ valor, index, isLast }) {
  const Icon = iconMap[valor.icono];
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), {
    stiffness: 250,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), {
    stiffness: 250,
    damping: 25,
  });

  const spotlightX = useTransform(mouseX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(mouseY, (v) => `${v * 100}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(260px circle at ${spotlightX} ${spotlightY}, rgba(209,72,58,0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative flex flex-col h-full min-h-[270px] lg:min-h-[300px] rounded-2xl bg-stone-50 border border-stone-200/60 p-7 overflow-hidden cursor-default shadow-sm hover:shadow-xl hover:shadow-black/5 hover:border-accent/30 transition-[box-shadow,border-color] duration-300 ${
        isLast ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {/* Spotlight que sigue al cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />

      {/* Número editorial */}
      <span className="absolute top-5 right-6 font-[Fraunces] italic text-3xl text-stone-200 group-hover:text-accent/25 transition-colors duration-300 select-none">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 flex flex-col h-full">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300 ease-out">
          {Icon && (
            <Icon
              size={22}
              className="text-accent group-hover:text-light transition-colors duration-300"
            />
          )}
        </div>

        <h3 className="font-[Fraunces] text-xl font-bold text-ink mb-2.5 leading-snug">
          {valor.titulo}
        </h3>

        <p className="text-stone-500 text-sm leading-relaxed flex-1">
          {valor.descripcion}
        </p>
      </div>

      {/* Línea de acento que se dibuja al hacer hover */}
      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-500 ease-out" />
    </motion.div>
  );
}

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {valores.map((v, i) => (
            <ValorCard
              key={v.id}
              valor={v}
              index={i}
              isLast={i === valores.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
