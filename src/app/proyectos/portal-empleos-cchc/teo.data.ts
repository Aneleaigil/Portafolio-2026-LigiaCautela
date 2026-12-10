export const caso = {
  title: "Diseño del nuevo portal trabajos en Obras.cl",
  meta: [
    { label: "Empresa", value: "2BRAINS" },
    { label: "Cliente", value: "CCHC" },
    { label: "Año", value: "2023-2024" },
    { label: "Mi rol", value: "Product designer" },
    { label: "Plataforma", value: "Web/App" },
    { label: "Herramientas", value: "Figma, figma Jam, Suite de google" },
  ],
  problematica: {
    title: "Problemática y contexto",
    paragraphs: [
      "Actualmente, no existe una plataforma específica para que trabajadores de la construcción postulen a ofertas laborales.",
      "Se dirigen directamente a las obras y postulan a las vacantes existentes, y la actual plataforma se conecta con la BNE, la cual no tiene una buena experiencia y tampoco tiene ofertas específicas para el sector.",
      "Esto hace que la base de datos esté desactualizada debido al poco interés de los trabajadores a inscribirse en la plataforma y, en consecuencia, de los empleadores.",
    ],
  },
  objetivos: {
    title: "Objetivos y solución",
    intro:
      "Se planteó de acuerdo a la investigación inicial, que incluyó entrevistas con usuarios finales (trabajadores y empresas), los siguientes objetivos:",
    items: [
      "Facilitar el acceso a ofertas laborales, especialmente para jóvenes.",
      "Actualizar la base de datos de trabajadores del sector.",
      "Facilitar la búsqueda de talento para las empresas.",
    ],
    cierre:
      "Para esto se determinó que el desarrollo del MVP (producto mínimo viable) del proyecto incluiría un rediseño de flujos existentes y la creación de nuevos flujos.",
    solucionTitle: "Solución",
    solucion:
      "Se decide separar ambas plataformas y se crea Trabajos en Obra, como una plataforma digital que conecta trabajadores y empresas del sector construcción.",
  },
  contribucion: {
    title: "Mi contribución",
    intro:
      "Gran parte de mi contribución al proyecto se enfocó en diseñar, y rediseñar en otros casos, tanto el viaje del usuario trabajador completo como el de la empresa, desde que se registra hasta que publica y gestiona a sus candidatos.",
    items: [
      "Se planteó una nueva arquitectura, la cual hiciera más sencillo para los usuarios encontrar el contenido, que estuviera acorde con el tono y voz de la marca.",
      "Se actualizó y refrescó la imagen del sitio acorde al nuevo UI kit y a la línea gráfica del sitio público.",
      "Se aplicó un contenido enfocado en los usuarios, con un lenguaje cercano y fácil de entender.",
    ],
  },
  sitemap: {
    title: "Sitemap y flujos de los usuarios del sitio",
    subtitle: "Sitemap del sitio",
    registroEmpresa: "Registro empresa",
    registroCandidato: "Registro del candidato",
    candidatoNota: "Flujo nuevo para registro al portal para el candidato",
  },
  viajes: {
    title: "Viajes diseñados - Prototipos",
    filas: [
      {
        titulo: "Viaje usuario empresa",
        texto: "El video de la izquierda representa parte de los flujos descritos de la sección empresa",
        items: [
          "Login e ingreso del usuario empresa",
          "Filtro para garantizar que solo empresas del sector de la construcción se registren.",
          "Rediseño dashboard usuario empresa",
          "Rediseño flujo de búsqueda de candidatos en la base de datos.",
          "Rediseño de creación de listas de candidatos.",
          "Diseño del flujo para crear obras",
          "Diseño del flujo de creación y publicación de ofertas laborales",
          "Diseño del flujo de gestión de los usuarios empresa (usuarios que pueden administrar los anuncios y los postulantes).",
        ],
        video: "viaje-empresa.mp4",
        mediaPos: "izquierda" as const,
      },
      {
        titulo: "Registro empresa",
        texto:
          "Sé diseño el registro del usuario empresa. En el prototipo se puede observar cómo en solo 2 pasos una empresa puede crear su cuenta e ingresar a su perfil, en el cual puede completar su registro.",
        extra:
          "Este diseño también tiene en cuenta el requerimiento de la plataforma de que sean empresas del sector de la construcción, a través de un filtro.",
        video: "registro-empresa.mp4",
        mediaPos: "derecha" as const,
      },
      {
        titulo: "Registro persona",
        texto: "En el registro persona se pudo evidenciar las siguientes mejoras:",
        items: [
          "El registro pasó de ser de 10 pasos a 4, ya que ahora es solo registro y validación con registro civil.",
          "Es mucho más rápido, ya que permite al usuario centrarse en lo importante: ingresar a la plataforma.",
          "Si el usuario no completa el registro, se guarda el proceso un tiempo y puede retomar el proceso donde quedó.",
          "Permite recuperar su cuenta sin necesidad de tener registro en el gobierno (clave única).",
          "Se permite el registro con pasaporte o DNI.",
          "Se valida al usuario con su número de teléfono.",
        ],
        video: "registro-persona.mp4",
        mediaPos: "izquierda" as const,
      },
      {
        titulo: "Viaje trabajador",
        texto: "Este viaje contempla desde completar su CV hasta la postulación a una oferta laboral.",
        items: [
          "Rediseño del login e ingreso del usuario trabajador",
          "Rediseño del flujo para ingresar datos y armar el CV en la plataforma",
          "Diseño de visualización de ofertas laborales",
          "Proceso de postulación a la oferta",
          "Diseño de visualización de mis postulaciones",
          "Nuevo sitemap del sitio privado del portal trabajadores",
          "Rediseño del buscador y filtros de búsqueda de ofertas laborales.",
        ],
        video: "viaje-trabajador.mp4",
        mediaPos: "derecha" as const,
      },
    ],
  },
};
