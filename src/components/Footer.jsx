import { siteConfig, redesSociales } from "../data/content";

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 22v-9h3l.5-4H13V6.5c0-1.2.3-2 2-2h2V1h-3c-3 0-4.5 1.6-4.5 4.3V9H7v4h2.5v9H13z" />
    </svg>
  );
}

const iconMap = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quién es", href: "#quien-es" },
  { label: "Valores", href: "#valores" },
  { label: "Hechos", href: "#hechos" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-l from-dark-light to-dark border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <span className="font-[Fraunces] text-2xl font-semibold text-white tracking-tight">
              {siteConfig.iniciales}<span className="text-accent">.</span>
            </span>
            <p className="text-stone-400 text-sm mt-3 leading-relaxed max-w-xs">
              {siteConfig.nombre} — {siteConfig.cargo} de {siteConfig.localidad},{" "}
              {siteConfig.provincia}. Gestión transparente y participativa.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Navegación</h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-stone-400 text-sm hover:text-accent transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Seguime</h4>
            <div className="flex gap-3">
              {redesSociales.map((r) => {
                const Icon = iconMap[r.icono];
                return (
                  <a
                    key={r.nombre}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={r.nombre}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-stone-400 hover:bg-accent/10 hover:text-accent transition-colors"
                  >
                    {Icon && <Icon className="w-[18px] h-[18px]" />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-stone-500 text-xs">
            &copy; {new Date().getFullYear()} {siteConfig.nombre}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
