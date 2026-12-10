/**
 * Contenido del caso Cencosud · gestión de casos (hand off de Figma).
 * Los medios marcados en pendientes no están en el proyecto todavía.
 */
export const caso = {
  volver: "Volver a Productos digitales",
  tags: ["Postventa", "Marketplace", "Backoffice", "Investigación", "Usabilidad"],
  title: "Proyecto de sistema de gestión de casos",
  subtitle: "Centralizamos la información de postventa en una sola pantalla para que los agentes resolvieran casos más rápido.",
  meta: [
    { label: "Empresa", value: "Drimo" },
    { label: "Cliente", value: "Cencosud" },
    { label: "Año", value: "2022" },
    { label: "Mi rol", value: "Diseñador UX/UI" },
    { label: "Plataforma", value: "Web" },
    { label: "Herramientas", value: "Figma, Miro, clickup, teams" },
  ],
  pasos: {
    contexto: {
      numero: "01",
      nombre: "Contexto",
      titulo: "Alta tasa de reclamos en el post-venta de paris.cl y su marketplace",
      imagen: "hero",
      imagenAlt: "Sistema vista operador: dashboard de mis casos",
      parrafos: [
        "El proyecto se origina en la búsqueda de responder más rápido a los clientes finales que compraban y reclamaban por retrasos o problemas con sus compras en el marketplace de Paris. Esto generaba altas tasas de reclamo en el Sernac, mala reputación de la tienda e incumplimiento de los SLA de los ejecutivos en la resolución de casos de postventa.",
        "Lo que inició como un sistema solo para el marketplace se amplió al post-venta de Paris, para mejorar la gestión y el SLA de ambas líneas de negocio. Esta decisión permitió integrar a los stakeholders y usuarios de ambas áreas, sentando las bases para una experiencia de postventa sin precedentes.",
      ],
    },
    empatizar: {
      numero: "02",
      nombre: "Empatizar",
      titulo: "El problema: un sistema fragmentado con cuellos de botella",
      parrafos: [
        "La resolución de casos de postventa del marketplace dependía de un backoffice con 33 agentes.",
        "Los casos entraban por varios canales y se gestionaban en el CRM Siebel, con 4 categorías y 24 subcategorías. La asignación era automática y equilibrada, con una meta de 30 casos diarios por agente. Sin embargo, este sistema generaba estos problemas:",
      ],
      problemas: [
        { label: "Información dispersa", text: "Más de 8 sistemas internos para buscar información y responder a un cliente. Muchos Excel con información infinita." },
        { label: "Retrasos en la resolución", text: "Buscar información de la compra y del cliente era complejo y tardío, lo que generaba retraso en la solución y respuesta al cliente final." },
        { label: "Casos sin resolver", text: "Una parte considerable de los tickets de postventa no se resolvían a tiempo, y se generaban duplicidades de casos." },
      ],
      imagen: "cifras",
      imagenAlt: "Cifras generales que sustentan la problemática",
    },
    investigar: {
      numero: "03",
      nombre: "Investigar",
      titulo: "Escuchamos a ejecutivos y stakeholders",
      intro: "Investigación cualitativa para entender los problemas de ambos grupos y desarrollar una solución integral.",
      grupos: [
        {
          titulo: "Ejecutivos",
          items: [
            { label: "Pérdida de concentración", text: "Retomar casos y evitar duplicar esfuerzos afectaba su eficiencia." },
            { label: "Duplicación de casos", text: "Falta de un sistema centralizado para el mismo producto." },
            { label: "Lentitud", text: "Usar múltiples sistemas al mismo tiempo ralentizaba el trabajo." },
          ],
        },
        {
          titulo: "Stakeholders",
          items: [
            { label: "Información fragmentada", text: "Dificultad para acceder y gestionar la información." },
            { label: "Cierre prematuro", text: "Devoluciones que se cerraban sin resolución completa." },
            { label: "Gestión manual", text: "Aumentaba el riesgo de errores humanos." },
            { label: "Acceso limitado a datos", text: "Proceso largo y engorroso." },
          ],
        },
      ],
      hallazgos: {
        titulo: "Hallazgos principales de entrevistas",
        items: [
          "Pérdida de tiempo por pasar de un sistema a otro para gestionar un caso, así como pérdidas de foco, de información y duplicidad de casos.",
          "Onboarding complejo y lento a los backoffice por cantidad de plataformas que hay que consultar.",
          "Se requiere de mayor visibilidad de la información para todos los involucrados en el proceso de gestión de un reclamo.",
        ],
      },
      conclusion: {
        titulo: "Con esta información se definió",
        items: [
          "Se propone un sistema fácil de usar, en donde la curva de aprendizaje de los ejecutivos sea más corta.",
          "Una plataforma donde se pueda consultar toda la información disponible de un caso en una pantalla.",
          "Sistema que permite al ejecutivo tener visibilidad de cómo va su gestión y por dónde debe comenzar, al tener priorizados sus casos.",
        ],
      },
      imagenes: [
        { key: "viajeAntiguo", alt: "Viaje antiguo del backoffice para resolver un caso" },
      ],
    },
    definir: {
      numero: "04",
      nombre: "Definir",
      titulo: "Qué debía resolver el sistema",
      insightTitulo: "Insight de partida “Proceso engorroso para buscar y validar información asi como fallas en la priorización de casos”",
      insightParrafo: "El problema no era la falta de datos, sino el costo de navegar entre sistemas para llegar a ellos, su mala priorización y facilidad de acceso a información importante para resolver los casos.",
    },
    idear: {
      numero: "05",
      nombre: "Idear",
      titulo: "De un laberinto a un punto único",
      tarjetas: [
        {
          estado: "Enfoque anterior",
          titulo: "Un laberinto de información",
          items: ["El usuario navegaba por múltiples sistemas para obtener datos.", "Proceso complejo y tedioso.", "Resolución de casos lenta y frustrante."],
          tone: "anterior" as const,
        },
        {
          estado: "Nuevo flujo",
          titulo: "Información centralizada",
          items: ["Toda la información en una única pantalla.", "Acceso rápido y sencillo.", "Análisis y resolución de casos más eficientes."],
          tone: "nuevo" as const,
        },
      ],
      imagen: "nuevoFlujo",
      imagenAlt: "Viaje propuesto del MVP para mejorar la experiencia del ejecutivo",
      tituloViaje: "Viaje propuesto MVP para mejorar la experiencia del ejecutivo",
      beneficios: [
        { label: "Menos esfuerzo", text: "Ahorro de tiempo y energía para el usuario." },
        { label: "Mayor eficiencia", text: "Tiempos de resolución más rápidos." },
        { label: "Mejor satisfacción", text: "Experiencia más fluida y placentera." },
      ],
      cierre: "El nuevo flujo reformula la experiencia, transformando un proceso complejo en uno simple y eficiente.",
    },
    priorizar: {
      numero: "06",
      nombre: "Priorizar",
      titulo: "Nueva arquitectura y priorización del MVP",
      parrafos: [
        "Con base en la investigación se propuso una nueva arquitectura (mapa del sitio). Las funciones del MVP se priorizaron en un taller con los dueños del proyecto, el equipo de desarrollo y el equipo de experiencia.",
      ],
      imagen: "arquitectura",
      imagenAlt: "Mapa del sitio con las funciones priorizadas para el MVP",
    },
    prototipar: {
      numero: "07",
      nombre: "Prototipar",
      titulo: "Prototipo: una sola pantalla con toda la información",
      parrafos: [
        "El prototipo del nuevo flujo reúne en una pantalla el contexto del caso, las fuentes de información y las acciones de resolución.",
      ],
    },
    testear: {
      numero: "08",
      nombre: "Testear",
      titulo: "Pruebas de usabilidad con 5 usuarios",
      parrafos: ["Evaluamos los esquemas de diseño y los prototipos del nuevo sistema con usuarios reales."],
      metodologia: [
        { label: "Plataforma", text: "Teams." },
        { label: "Protocolo", text: "Contexto del usuario y del sistema, preguntas sobre su rol y experiencia, y priorización de casos." },
        { label: "Tareas", text: "Resolver un caso, asociar el SKU correcto y comentar cada vista." },
      ],
      resultados: [
        "Comentarios y sugerencias para mejorar la usabilidad del sistema.",
        "Información sobre cómo los usuarios priorizan casos y resuelven problemas.",
        "Áreas de mejora en la presentación de la información.",
      ],
      conclusion: {
        titulo: "Las pruebas nos permitieron",
        items: ["Validar el diseño y la funcionalidad del sistema.", "Identificar y corregir errores.", "Mejorar la experiencia del usuario final."],
        cierre: "Este enfoque centrado en el usuario nos asegura un sistema intuitivo, eficiente y que responde a las necesidades de sus usuarios.",
      },
    },
    solucion: {
      numero: "09",
      nombre: "Solución",
      titulo: "La solución: un ecosistema de postventa centralizado",
      parrafos: [
        "Una arquitectura (mapa del sitio) que reúne los sistemas de postventa en un solo punto de trabajo, con las funciones del MVP priorizadas.",
        "El resultado es un ecosistema de postventa optimizado que centraliza todos los sistemas utilizados, con el MVP priorizado junto al equipo de negocio, desarrollo y experiencia.",
      ],
      imagen: "hero",
      imagenAlt: "Sistema vista operador: pantalla final del dashboard",
    },
  },
};
