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

function TwitterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 3H21l-6.7 7.6L22 21h-5.9l-4.6-5.9L5.9 21H3.7l7.1-8.1L2.5 3h6l4.1 5.3L18.9 3zM17.8 19.1h1.2L7.4 4.8H6.1l11.7 14.3z" />
    </svg>
  );
}

function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 8.5s-.2-1.5-.8-2.1c-.8-.8-1.6-.8-2-.9C16.6 5.2 12 5.2 12 5.2h0s-4.6 0-7.2.3c-.4 0-1.2.1-2 .9C2.2 7 2 8.5 2 8.5S1.8 10.3 1.8 12v1.8c0 1.8.2 3.5.2 3.5s.2 1.5.8 2.1c.8.8 1.8.8 2.3.9 1.6.2 7 .3 7 .3s4.6 0 7.2-.3c.4 0 1.2-.1 2-.9.6-.6.8-2.1.8-2.1s.2-1.8.2-3.5V12c0-1.8-.2-3.5-.2-3.5zM9.7 15.4V9.2l5.4 3.1-5.4 3.1z" />
    </svg>
  );
}

const iconMap = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Twitter: TwitterIcon,
  Youtube: YoutubeIcon,
};

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quién es", href: "#quien-es" },
  { label: "Valores", href: "#valores" },
  { label: "Hechos", href: "#hechos" },
  { label: "Propuestas", href: "#propuestas" },
  { label: "Participá", href: "#participa" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-dark via-dark-lighter to-dark border-t border-white/5">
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
            <h4 className="font-semibold text-white text-sm mb-4">Seguinos</h4>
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

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-xs">
            &copy; {new Date().getFullYear()} {siteConfig.nombre}. Todos los derechos reservados.
          </p>
          <a
            href="#admin"
            className="text-stone-600 text-xs hover:text-stone-400 transition-colors"
          >
            Panel Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
