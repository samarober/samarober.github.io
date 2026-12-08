// =========================================
// DATOS DEL PORTFOLIO
// Edita este archivo para cambiar el contenido de la web.
// No hace falta tocar el HTML ni el resto del JS.
// =========================================

const profile = {
  name: "Roberto",
  role: "Estudiante de Desarrollo de Aplicaciones Web",
  shortBio:
    "Construyendo proyectos reales mientras aprendo. Interesado en el desarrollo fullstack, la arquitectura de software y la cultura open source.",
  photo: "assets/img/mi-foto.png",
  github: "https://github.com/samarober",
  email: "samarober12@gmail.com",
  // Lo que aparece en la "terminal" del hero
  focus: ["backend", "java", "postgreSQL", "docker"],
  // Enlaces de la sección de contacto (deja url en null para ocultarlo)
  social: [
    { label: "GitHub", url: "https://github.com/samarober" },
    { label: "LinkedIn", url: null },
    { label: "Steam Workshop", url: "https://steamcommunity.com/id/Samacleto/myworkshopfiles/" },
  ],
};

// Estados posibles: "En desarrollo", "Publicado", "Completado", "Archivado"
const projects = [
  {
    id: 1,
    title: "Sistema TPV",
    description:
      "Arquitectura completa de un punto de venta: frontend React, API REST en Java y base de datos PostgreSQL. Todo el entorno containerizado con Docker para garantizar despliegues reproducibles.",
    tags: ["React", "Java", "PostgreSQL", "Docker"],
    github: "https://github.com/samarober/tfg-tpv-daw",
    demo: null,
    status: "En desarrollo",
    featured: true,
  },
  {
    id: 4,
    title: "FPV Lap Timer — ESP32",
    description:
      "Cronómetro de vueltas para drones FPV: un ESP32 detecta el paso del dron por el RSSI de su señal de vídeo de 5.8 GHz y envía los tiempos por WebSocket a una web móvil que los canta en voz alta. Firmware modular con FreeRTOS, tests unitarios y CI, sobre hardware reciclado de un monitor FPV.",
    tags: ["ESP32", "C++", "FreeRTOS", "JavaScript", "WebSockets"],
    github: "https://github.com/samarober/fpv-lap-timer",
    demo: null,
    status: "Publicado",
    featured: true,
  },
  {
    id: 2,
    title: "Community Patch — Project Zomboid",
    description:
      "Mod publicado en Steam Workshop bajo la firma Samacleto. Centrado en mejorar la experiencia de la comunidad de jugadores mediante correcciones y ajustes de calidad de vida.",
    tags: ["Lua", "Steam Workshop", "Game Modding"],
    github: null,
    demo: "https://steamcommunity.com/id/Samacleto/myworkshopfiles/",
    status: "Publicado",
    featured: false,
  },
  {
    id: 3,
    title: "Este portfolio",
    description:
      "Web personal hecha desde cero con HTML, CSS y JavaScript sin frameworks, desplegada en GitHub Pages. El contenido se genera a partir de un único archivo de datos.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/samarober/samarober.github.io",
    demo: "https://samarober.github.io/",
    status: "Completado",
    featured: false,
  },
];

const techStack = [
  { category: "Backend & Base de Datos", items: ["Java", "PostgreSQL", "SQL"] },
  { category: "Infraestructura & Herramientas", items: ["Docker", "Git", "GitHub"] },
  { category: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { category: "Sistemas embebidos", items: ["ESP32", "C++", "FreeRTOS", "PlatformIO"] },
];
