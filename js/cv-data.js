// =========================================
// DATOS DEL CURRÍCULUM (página /cv)
// Edita este archivo para actualizar el CV de la web.
// El PDF descargable va en cv/CV_Roberto_Samaniego.pdf: si existe,
// aparece automáticamente el botón "Descargar PDF".
// =========================================

const cv = {
  name: "Roberto Samaniego Moreno",
  headline: "Desarrollador Web Junior · Técnico de Sistemas y Soporte",
  location: "Oropesa del Mar (Castellón)",
  email: "samarober12@gmail.com",
  links: [
    { label: "linkedin.com/in/roberto-samaniego-moreno", url: "https://www.linkedin.com/in/roberto-samaniego-moreno" },
    { label: "github.com/samarober", url: "https://github.com/samarober" },
    { label: "samarober.github.io", url: "https://samarober.github.io/" },
  ],
  pdf: "CV_Roberto_Samaniego.pdf",

  profile:
    "Técnico en Sistemas Microinformáticos y Redes y estudiante de Desarrollo de Aplicaciones Web, con experiencia real en soporte informático en la administración pública. Desarrollo proyectos con Java, PostgreSQL, React y Docker, publicados en GitHub. Busco prácticas donde aportar en soporte, sistemas y desarrollo, y seguir creciendo en un equipo técnico.",

  skills: [
    { label: "Desarrollo", value: "Java, JavaScript, HTML, CSS, React, SQL" },
    { label: "Bases de datos", value: "PostgreSQL" },
    { label: "Sistemas y herramientas", value: "Docker, Git, GitHub, Windows, Linux (Fedora), redes, helpdesk" },
    { label: "Transversales", value: "atención al usuario, trabajo en equipo, gestión de grupos, comunicación en público" },
  ],

  projects: [
    {
      title: "Sistema TPV (proyecto final de DAW)",
      tech: "React · Java · PostgreSQL · Docker",
      link: { label: "Ver en GitHub", url: "https://github.com/samarober/tfg-tpv-daw" },
      bullets: [
        "Punto de venta completo: frontend en React, API REST en Java y base de datos PostgreSQL.",
        "Entorno contenerizado con Docker para que cualquiera pueda levantarlo con un solo comando.",
      ],
    },
    {
      title: "Portfolio personal",
      tech: "HTML · CSS · JavaScript",
      link: { label: "samarober.github.io", url: "https://samarober.github.io/" },
      bullets: [
        "Web estática sin frameworks, adaptada a móvil, con el contenido generado desde un único archivo de datos y publicada con GitHub Pages.",
      ],
    },
    {
      title: "FPV Lap Timer — ESP32",
      tech: "C++ · FreeRTOS · JavaScript · WebSockets",
      link: { label: "Ver en GitHub", url: "https://github.com/samarober/fpv-lap-timer" },
      bullets: [
        "Cronómetro de vueltas para drones FPV: un ESP32 detecta el paso del dron por el RSSI de su señal de vídeo de 5.8 GHz y envía los tiempos por WebSocket a una web móvil que los canta en voz alta.",
        "Firmware modular con muestreo en tarea FreeRTOS, detección con histéresis y tests unitarios, integración continua en GitHub Actions y hardware reciclado de un monitor FPV.",
      ],
    },
  ],

  experience: [
    {
      title: "Técnico Informático (helpdesk)",
      org: "Ayuntamiento de Oropesa del Mar",
      dates: "nov 2022 – may 2023",
      bullets: [
        "Soporte a usuarios y resolución de incidencias de hardware y software.",
        "Instalación, configuración y mantenimiento preventivo de equipos.",
      ],
    },
    {
      title: "Monitor de actividades extraescolares",
      org: "CEIP La Mediterrània",
      dates: "dic 2025 – jun 2026",
      bullets: ["Planificación de actividades y gestión de grupos de alumnos, con responsabilidad sobre su seguridad."],
    },
    {
      title: "Ponente de charlas sobre drones y seguridad",
      org: "Actividad externa",
      dates: "2023 – actualidad",
      bullets: ["Talleres para niños y adultos sobre normativa y prevención de riesgos: comunicación técnica a público no especializado."],
    },
    {
      title: "Monitor de pista y atención al cliente",
      org: "Karting Marlon Kart",
      dates: "2017 – 2022",
      bullets: ["Atención al cliente, gestión de grupos y cumplimiento de normas de seguridad en un entorno de alta demanda."],
    },
  ],

  education: [
    { title: "CFGS Desarrollo de Aplicaciones Web (DAW)", org: "IES Caminàs, Castellón", dates: "2024 – actualidad" },
    { title: "CFGM Sistemas Microinformáticos y Redes (SMR)", org: "Centro de Formación Implika", dates: "2021 – 2023" },
    { title: "Monitor de Ocio y Tiempo Libre", org: "eDocentes", dates: "2026" },
  ],

  languages: "Español y valenciano: nativo · Inglés: A2 (lectura de documentación técnica)",
};
