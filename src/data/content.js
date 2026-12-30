import sanMartinAntes from "./../assets/placeholders/san-martin-antes.svg";
import sanMartinDespues from "./../assets/placeholders/san-martin-despues.svg";

export const siteConfig = {
  nombre: "Carlos María Oviedo",
  nombreCorto: "Carlos Oviedo",
  iniciales: "CO",
  cargo: "Intendente",
  localidad: "Villa Cura Brochero",
  provincia: "Córdoba",
  slogan: "Gestión que se ve, futuro que se construye.",
  subtitulo: "Vecino, padre y gestor público. Desde el 10 de diciembre de 2019 transformando Villa Cura Brochero con obras concretas, transparencia y la participación de cada barrio.",
};

export const bio = {
  epigrafe: "Quién es",
  titulo: "Un vecino al frente de la gestión",
  parrafos: [
    "Carlos María Oviedo nació y se crió en Villa Cura Brochero. Antes de la política fue docente y referente de su comunidad, siempre cerca de los vecinos y sus necesidades.",
    "Asumió como Intendente el 10 de diciembre de 2019 con un compromiso simple: gobernar cerca de la gente, con las cuentas claras y mirando cada obra como si fuera para su propia familia.",
    "Hoy encabeza una gestión que prioriza la obra pública, la salud y la educación, sin perder el contacto directo con cada barrio de la ciudad.",
  ],
  trayectoria: [
    { año: "2015", hito: "Concejal electo por Villa Cura Brochero" },
    { año: "10 dic 2019", hito: "Asume como Intendente de Villa Cura Brochero" },
    { año: "2023", hito: "Reelecto con el 61% de los votos" },
  ],
};

export const metricas = [
  { valor: "147", label: "obras finalizadas" },
  { valor: "32 km", label: "de asfalto nuevo" },
  { valor: "5.200", label: "familias beneficiadas" },
  { valor: "98%", label: "de ejecución presupuestaria" },
  { valor: "$1.400M", label: "invertidos en salud" },
  { valor: "12", label: "plazas renovadas" },
];

export const valores = [
  {
    id: "transparencia",
    titulo: "Transparencia real",
    descripcion: "Publicamos cada peso invertido. Rendiciones mensuales abiertas, licitaciones transmitidas en vivo y un portal de datos que cualquier vecino puede auditar.",
    icono: "Eye",
  },
  {
    id: "cercanía",
    titulo: "Cercanía",
    descripcion: "Recorremos los barrios todas las semanas. No hay escritorio que reemplace escuchar al vecino en la vereda, en la plaza o en la sala del dispensario.",
    icono: "Heart",
  },
  {
    id: "eficiencia",
    titulo: "Eficiencia",
    descripcion: "Cada obra tiene plazo, presupuesto y responsable. Digitalizamos 85% de los trámites municipales para que el vecino no pierda tiempo.",
    icono: "Zap",
  },
  {
    id: "inclusion",
    titulo: "Inclusión",
    descripcion: "Programas de empleo joven, talleres de oficios y microcréditos para emprendedores. El crecimiento tiene que llegar a todos los barrios por igual.",
    icono: "Users",
  },
  {
    id: "sustentabilidad",
    titulo: "Sustentabilidad",
    descripcion: "Planta de reciclado, luminaria LED en toda la ciudad y forestación con 3.000 árboles nativos. Pensamos en Villa Cura Brochero de las próximas generaciones.",
    icono: "Leaf",
  },
];

export const hechos = [
  {
    id: 1,
    titulo: "Pavimentación Barrio San Martín",
    categoria: "Infraestructura",
    barrio: "San Martín",
    fecha: "Mar 2024",
    estado: "Finalizada",
    imagen: null,
    imgAntes: sanMartinAntes,
    imgDespues: sanMartinDespues,
    resumen: "8 cuadras de asfalto nuevo con cordón cuneta, desagües pluviales y señalización vial completa.",
    detalle: "La obra benefició a más de 600 familias del barrio San Martín. Se ejecutó en 90 días con mano de obra local, generando 45 puestos de trabajo directos. Incluyó la instalación de 32 luminarias LED y la construcción de 4 rampas de accesibilidad.",
  },
  {
    id: 2,
    titulo: "Centro de Salud Norte",
    categoria: "Salud",
    barrio: "Los Álamos",
    fecha: "Jun 2024",
    estado: "Finalizada",
    imagen: null,
    imgAntes: null,
    imgDespues: null,
    resumen: "Nuevo centro de atención primaria con consultorios, laboratorio y farmacia municipal.",
    detalle: "Un edificio de 420 m² que atiende a 12.000 vecinos de la zona norte. Cuenta con 6 consultorios, sala de emergencias, laboratorio de análisis clínicos, farmacia con medicamentos gratuitos y ambulancia propia. Funciona de lunes a sábado con guardias rotativas.",
  },
  {
    id: 3,
    titulo: "Polo Educativo Digital",
    categoria: "Educación",
    barrio: "Centro",
    fecha: "Ago 2024",
    estado: "Finalizada",
    imagen: null,
    imgAntes: null,
    imgDespues: null,
    resumen: "Espacio de formación tecnológica con aulas equipadas, fibra óptica y programas de capacitación.",
    detalle: "120 computadoras nuevas, conexión de fibra óptica simétrica y un programa de alfabetización digital que ya capacitó a 800 adultos mayores. Se dictan cursos de programación, diseño gráfico y marketing digital con certificación oficial.",
  },
  {
    id: 4,
    titulo: "Costanera del Río",
    categoria: "Turismo",
    barrio: "Ribera Sur",
    fecha: "Nov 2024",
    estado: "En ejecución",
    imagen: null,
    imgAntes: null,
    imgDespues: null,
    resumen: "Paseo costanero de 2,5 km con bicisenda, iluminación y espacios gastronómicos.",
    detalle: "Un proyecto que va a transformar la ribera sur en el nuevo punto de encuentro de la ciudad. Incluye bicisenda de doble mano, 3 paradores gastronómicos, anfiteatro al aire libre para 500 personas, juegos infantiles inclusivos y estacionamiento para 200 vehículos.",
  },
  {
    id: 5,
    titulo: "Red de Cloacas Barrio Belgrano",
    categoria: "Infraestructura",
    barrio: "Belgrano",
    fecha: "Sep 2024",
    estado: "Finalizada",
    imagen: null,
    imgAntes: null,
    imgDespues: null,
    resumen: "Extensión de la red cloacal a 14 manzanas que carecían del servicio desde hace 20 años.",
    detalle: "Una deuda histórica saldada. Se tendieron 4.200 metros lineales de cañería, se conectaron 380 viviendas y se construyó una estación de bombeo. La obra mejoró las condiciones sanitarias de más de 1.500 personas y eliminó los pozos ciegos del barrio.",
  },
  {
    id: 6,
    titulo: "Programa Empleo Joven",
    categoria: "Inclusión",
    barrio: "Todos",
    fecha: "Ene 2025",
    estado: "En ejecución",
    imagen: null,
    imgAntes: null,
    imgDespues: null,
    resumen: "Plan de primer empleo formal con pasantías en empresas locales y formación en oficios.",
    detalle: "Ya participaron 450 jóvenes de entre 18 y 25 años. El programa articula con 35 empresas y comercios de la ciudad que ofrecen pasantías rentadas de 6 meses. Incluye talleres de carpintería, electricidad, gastronomía y programación. El 72% de los egresados consiguió empleo formal.",
  },
];

export const testimonios = [
  {
    id: 1,
    nombre: "Marta Lucero",
    barrio: "San Martín",
    foto: null,
    audioSrc: null,
    duracion: "0:42",
    extracto: "Esperamos 20 años por el asfalto. Hoy mis nietos pueden ir en bici a la escuela sin embarrarse.",
  },
  {
    id: 2,
    nombre: "Roberto Funes",
    barrio: "Los Álamos",
    foto: null,
    audioSrc: null,
    duracion: "1:05",
    extracto: "El centro de salud nos cambió la vida. Antes teníamos que viajar a Córdoba para cualquier estudio.",
  },
  {
    id: 3,
    nombre: "Claudia Pereyra",
    barrio: "Belgrano",
    foto: null,
    audioSrc: null,
    duracion: "0:38",
    extracto: "Por fin tenemos cloacas. Parece mentira pero era lo que más necesitábamos en el barrio.",
  },
  {
    id: 4,
    nombre: "Lucas Medina",
    barrio: "Centro",
    foto: null,
    audioSrc: null,
    duracion: "0:55",
    extracto: "Gracias al Polo Digital aprendí a programar. Hoy trabajo freelance desde Villa Cura Brochero.",
  },
  {
    id: 5,
    nombre: "Graciela Domínguez",
    barrio: "Ribera Sur",
    foto: null,
    audioSrc: null,
    duracion: "1:12",
    extracto: "La costanera va a ser un orgullo para todos. Ya se ve cómo va a quedar y es hermoso.",
  },
];

export const ejesTematicos = [
  "Todos",
  "Infraestructura",
  "Salud",
  "Educación",
  "Turismo/Producción",
  "Seguridad",
];

export const propuestas = [
  {
    id: 1,
    eje: "Infraestructura",
    titulo: "Asfalto para los 5 barrios que faltan",
    que: "Pavimentar las 42 cuadras de tierra que quedan en Villa Cura Brochero, priorizando las zonas cercanas a escuelas y centros de salud.",
    impacto: "3.800 vecinos dejan el barro y el polvo. Mejora la circulación del transporte público y bajan los tiempos de respuesta de ambulancias.",
    plazo: "24 meses",
  },
  {
    id: 2,
    eje: "Salud",
    titulo: "Hospital Municipal 24 horas",
    que: "Ampliar el hospital con un ala de internación de 20 camas, quirófano y terapia intermedia para no depender de traslados a Córdoba capital.",
    impacto: "Atención de urgencias sin derivaciones. Reducción del 60% en traslados de emergencia.",
    plazo: "36 meses",
  },
  {
    id: 3,
    eje: "Educación",
    titulo: "Becas municipales universitarias",
    que: "Fondo de 200 becas anuales para estudiantes de Villa Cura Brochero que cursen en universidades públicas, cubriendo transporte y material de estudio.",
    impacto: "Más pibes y pibas de acá con título universitario. Hoy el 40% deja la carrera por falta de recursos.",
    plazo: "Inicio inmediato",
  },
  {
    id: 4,
    eje: "Turismo/Producción",
    titulo: "Parque Industrial PyME",
    que: "Habilitar 15 hectáreas con servicios completos (gas, luz trifásica, fibra óptica) y créditos blandos para radicación de nuevas industrias.",
    impacto: "Generación de 300 puestos de trabajo genuinos. Diversificación productiva y valor agregado local.",
    plazo: "18 meses",
  },
  {
    id: 5,
    eje: "Seguridad",
    titulo: "Centro de Monitoreo Integral",
    que: "Instalar 120 cámaras de seguridad con reconocimiento de patentes, conectadas a un centro de operaciones municipal activo las 24 horas.",
    impacto: "Cobertura del 90% de los accesos y puntos críticos. Respuesta coordinada con policía en menos de 5 minutos.",
    plazo: "12 meses",
  },
  {
    id: 6,
    eje: "Infraestructura",
    titulo: "Red de agua potable zona oeste",
    que: "Extender la red de agua potable a los barrios Los Paraísos y Villa Nueva, que hoy dependen de camiones cisterna.",
    impacto: "2.100 vecinos acceden a agua segura las 24 horas. Fin de una espera de 15 años.",
    plazo: "14 meses",
  },
];

export const redesSociales = [
  { nombre: "Instagram", url: "#", icono: "Instagram" },
  { nombre: "Facebook", url: "#", icono: "Facebook" },
  { nombre: "Twitter / X", url: "#", icono: "Twitter" },
  { nombre: "YouTube", url: "#", icono: "Youtube" },
];
