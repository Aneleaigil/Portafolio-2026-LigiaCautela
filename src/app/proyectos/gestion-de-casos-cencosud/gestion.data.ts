export const caso = {
  volver: "Volver a Productos digitales",
  title: "Proyecto de sistema de gestión de casos",
  meta: [
    { label: "Cliente", value: "Cencosud" },
    { label: "Año", value: "2022" },
  ],
  contexto: {
    title: "Contexto y problemática",
    paragraphs: [
      "El proyecto comenzó centrándose en el marketplace de postventa de Paris, pero rápidamente se expandió para abarcar tanto el área de postventa como el marketplace en su conjunto.",
      "Esta decisión estratégica permitió integrar a los stakeholders y usuarios de ambas áreas, sentando las bases para una experiencia de postventa sin precedentes.",
    ],
    desafioTitle: "El desafío: un sistema fragmentado con cuellos de botella",
    desafioParagraphs: [
      "En el pasado, la resolución de casos de postventa del marketplace dependía de un backoffice con 33 agentes.",
      "Los casos ingresaban a través de diversos canales y se gestionaban en el CRM Siebel, donde se clasificaban en 4 categorías y 24 subcategorías. La asignación de casos era automática y equilibrada, con una meta diaria de 30 casos por agente.",
      "Sin embargo, este sistema fragmentado generaba varios problemas:",
    ],
    problemas: [
      { label: "Información dispersa", text: "Los agentes tenían que navegar por más de 8 sistemas internos para obtener la información necesaria para responder a los clientes." },
      { label: "Retrasos en la resolución", text: "La búsqueda de información y la complejidad del sistema generaban demoras en la gestión de los casos." },
      { label: "Acumulación de casos sin resolver", text: "La falta de eficiencia en el proceso provocaba que un número considerable de casos no se resolvieran a tiempo." },
    ],
    solucion: "La solución: un ecosistema de postventa optimizado que centralice todos los sistemas utilizados.",
  },
  investigacion: {
    title: "Investigación cualitativa",
    intro: "Investigamos a fondo los problemas de stakeholders y usuarios para desarrollar una solución integral.",
    ejecutivos: {
      title: "Ejecutivos",
      items: [
        { label: "Pérdida de concentración", text: "Retomar casos y evitar duplicar esfuerzos afectaba su eficiencia." },
        { label: "Duplicación de casos", text: "Falta de un sistema centralizado para el mismo producto." },
        { label: "Lentitud en el procesamiento", text: "Usar múltiples sistemas al mismo tiempo ralentizaba el trabajo." },
      ],
    },
    stakeholders: {
      title: "Stakeholders",
      items: [
        { label: "Información fragmentada", text: "Dificultad para acceder y gestionar la información." },
        { label: "Cierre prematuro de casos", text: "Casos como devoluciones se cerraban sin resolución completa." },
        { label: "Gestión manual de devoluciones", text: "Aumentaba el riesgo de errores humanos." },
        { label: "Acceso limitado a datos", text: "Proceso largo y engorroso para obtener acceso." },
      ],
    },
    conclusion: {
      title: "Con esta información",
      items: [
        "Definimos objetivos claros para el proyecto.",
        "Diseñamos una solución integral que satisfacía las necesidades de ambos grupos.",
        "Desarrollamos un sistema intuitivo y eficiente que facilitaba el trabajo.",
      ],
      cierre: "La investigación y las entrevistas fueron fundamentales para el éxito del proyecto.",
    },
    imagenes: [
      { key: "matriz", alt: "Análisis de entrevistas con una matriz arcoíris" },
      { key: "hallazgos", alt: "Hallazgos y temáticas de las entrevistas" },
      { key: "deseables", alt: "Deseables para el futuro" },
    ],
  },
  simplificacion: {
    title: "Simplificando la experiencia",
    tarjetas: [
      {
        estado: "Enfoque anterior",
        titulo: "Un laberinto de información",
        items: ["El usuario navegaba por múltiples sistemas para obtener datos.", "Proceso complejo y tedioso.", "Resolución de casos lenta y frustrante."],
        imagen: "enfoque",
        tone: "anterior",
      },
      {
        estado: "Nuevo flujo",
        titulo: "Un oasis de información centralizada",
        items: ["Toda la información en una única pantalla.", "Acceso rápido y sencillo.", "Análisis y resolución de casos más eficientes."],
        imagen: "nuevo",
        tone: "nuevo",
      },
    ],
    beneficiosTitle: "Beneficios",
    beneficios: [
      { label: "Menos esfuerzo para el usuario", text: "Ahorro de tiempo y energía." },
      { label: "Mayor eficiencia", text: "Tiempos de resolución más rápidos." },
      { label: "Mejor satisfacción del usuario", text: "Experiencia más fluida y placentera." },
    ],
    cierre: "El nuevo flujo reformula la experiencia, transformando un proceso complejo en uno simple y eficiente.",
  },
  arquitectura: {
    title: "Nueva arquitectura y priorización para el MVP",
    description:
      "Con base en la investigación y los descubrimientos, se propone una nueva arquitectura (mapa del sitio) para este proyecto. Aquí se pueden apreciar las funciones priorizadas para el MVP. Estas fueron priorizadas en colaboración con los dueños del proyecto, el equipo de desarrollo y experiencia en un taller.",
  },
  usabilidad: {
    title: "Evaluando con pruebas de usabilidad",
    description:
      "Enfocados en la mejor experiencia para los usuarios, realizamos pruebas de usabilidad con 5 usuarios para evaluar los esquemas de diseño y prototipos del nuevo sistema.",
    metodologia: {
      plataforma: "Teams",
      protocolo: [
        "Contextualización del usuario y del sistema.",
        "Preguntas sobre su rol y experiencia.",
        "Priorización de casos.",
      ],
      tareas: [
        "Resolver un caso usando la información proporcionada.",
        "Asociar el SKU correcto a un caso.",
        "Comentar sobre cada vista del sistema.",
      ],
    },
    resultados: [
      "Valiosos comentarios y sugerencias para mejorar la usabilidad del sistema.",
      "Información sobre la experiencia del usuario en la priorización de casos y la resolución de problemas.",
      "Identificación de áreas de mejora en la presentación de la información.",
    ],
    conclusion: {
      title: "Las pruebas de usabilidad nos permitieron",
      items: ["Validar el diseño y la funcionalidad del sistema.", "Identificar y corregir errores.", "Mejorar la experiencia del usuario final."],
      cierre: "Este enfoque centrado en el usuario nos asegura un sistema intuitivo, eficiente y que responde a las necesidades de sus usuarios.",
    },
  },
};
