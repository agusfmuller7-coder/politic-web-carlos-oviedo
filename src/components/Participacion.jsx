import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, UserPlus, CheckCircle } from "lucide-react";
import { barrios } from "../data/content";

function SuccessMessage({ message, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center py-12 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
        <CheckCircle size={32} className="text-emerald-600" />
      </div>
      <h3 className="font-[Fraunces] text-xl font-bold text-ink mb-2">{message}</h3>
      <p className="text-stone-600 text-sm mb-6">Te vamos a contactar pronto.</p>
      <button
        onClick={onReset}
        className="text-accent text-sm hover:underline"
      >
        Enviar otro mensaje
      </button>
    </motion.div>
  );
}

export default function Participacion() {
  const [formData, setFormData] = useState({ nombre: "", barrio: "", tipo: "propuesta", mensaje: "" });
  const [volData, setVolData] = useState({ nombre: "", telefono: "", area: "" });
  const [formSent, setFormSent] = useState(false);
  const [volSent, setVolSent] = useState(false);

  const handleForm = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  const handleVol = (e) => {
    e.preventDefault();
    setVolSent(true);
  };

  const inputClass =
    "w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-ink text-sm placeholder-stone-400 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-colors";

  return (
    <section id="participa" className="bg-light py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">
            Tu voz importa
          </span>
          <h2 className="font-[Fraunces] text-4xl md:text-5xl font-bold text-ink mt-3 tracking-tight">
            Participá
          </h2>
          <p className="text-stone-600 mt-4 max-w-xl mx-auto">
            La gestión la construimos entre todos. Dejanos tu propuesta, contanos un problema o sumate como voluntario.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-stone-50 border border-stone-200/60 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Send size={18} className="text-accent" />
              </div>
              <h3 className="font-[Fraunces] text-xl font-bold text-ink">
                Propuesta o reclamo
              </h3>
            </div>

            <AnimatePresence mode="wait">
              {formSent ? (
                <SuccessMessage
                  key="success"
                  message="¡Recibimos tu mensaje!"
                  onReset={() => { setFormSent(false); setFormData({ nombre: "", barrio: "", tipo: "propuesta", mensaje: "" }); }}
                />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleForm}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    required
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    required
                    value={formData.barrio}
                    onChange={(e) => setFormData({ ...formData, barrio: e.target.value })}
                    className={`${inputClass} ${!formData.barrio ? "text-stone-400" : ""}`}
                  >
                    <option value="" disabled>Tu barrio</option>
                    {barrios.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <div className="flex gap-3">
                    {["propuesta", "reclamo"].map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setFormData({ ...formData, tipo: t })}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                          formData.tipo === t
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-stone-200 text-stone-500 hover:border-stone-300"
                        }`}
                      >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Contanos..."
                    required
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-accent text-light font-semibold rounded-xl hover:bg-accent-hover transition-colors"
                  >
                    Enviar
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-stone-50 border border-stone-200/60 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <UserPlus size={18} className="text-accent" />
              </div>
              <h3 className="font-[Fraunces] text-xl font-bold text-ink">
                Sumate como voluntario
              </h3>
            </div>

            <AnimatePresence mode="wait">
              {volSent ? (
                <SuccessMessage
                  key="success"
                  message="¡Bienvenido al equipo!"
                  onReset={() => { setVolSent(false); setVolData({ nombre: "", telefono: "", area: "" }); }}
                />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleVol}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    required
                    value={volData.nombre}
                    onChange={(e) => setVolData({ ...volData, nombre: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono o WhatsApp"
                    required
                    value={volData.telefono}
                    onChange={(e) => setVolData({ ...volData, telefono: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    required
                    value={volData.area}
                    onChange={(e) => setVolData({ ...volData, area: e.target.value })}
                    className={`${inputClass} ${!volData.area ? "text-stone-400" : ""}`}
                  >
                    <option value="" disabled>¿En qué área te gustaría ayudar?</option>
                    <option value="territorial">Trabajo territorial</option>
                    <option value="comunicacion">Comunicación y redes</option>
                    <option value="eventos">Eventos y logística</option>
                    <option value="profesional">Asesoramiento profesional</option>
                    <option value="otro">Otro</option>
                  </select>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    Al sumarte aceptás que te contactemos por WhatsApp o teléfono para coordinar actividades.
                  </p>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-accent text-light font-semibold rounded-xl hover:bg-accent-hover transition-colors"
                  >
                    Quiero ser voluntario
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
