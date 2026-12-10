export const caso = {
  volver: "Volver a Productos digitales",
  titleLines: ["Rediseño del tótem de autoservicio", "ubicado en sucursales"],
  meta: [
    { label: "Empresa", value: "2BRAINS" },
    { label: "Cliente", value: "Caja Los Andes" },
    { label: "Año", value: "2022-2023" },
    { label: "Mi rol", value: "Diseñador UX/UI" },
    { label: "Plataforma", value: "Totem" },
    { label: "Herramientas", value: "Figma, Miro, Maze, Monday" },
  ],
  contexto: {
    title: "Contexto y problemática",
    paragraphs: [
      "En base a una necesidad vista de mejorar la experiencia en todos los canales digitales se replanteó hacer un rediseño del tótem, hacer que este sea autoconclusivo y fácil de utilizar, y en consecuencia potenciar este canal con el objetivo de descongestionar las sucursales y que la atención con ejecutivos sea más especializada.",
      "Para lograr el objetivo se rediseñaron para esta primera etapa los siguientes flujos:",
    ],
    flujos: [
      "Ingreso al tótem",
      "Viaje de licencias médicas",
      "Home y menú del tótem",
      "Viaje de asignación familiar",
    ],
  },
  investigacion: {
    title: "Investigación y testeos",
    paragraphs: [
      "Para este rediseño se ejecutaron estudios y análisis de métricas y literales de encuestas del autoservicio. En este análisis presentado se concluye que un 41% de los encuestados necesitó ayuda para hacer su trámite, por lo cual el tótem no estaba cumpliendo con su principal objetivo de ser autoconclusivo.",
      "Se efectuaron diversos tests, tanto moderados como no moderados, mediante Maze, con el fin de validar las propuestas de mejora en los flujos de ingreso o login, licencias médicas, home y acreditación de cargas familiares.",
      "También se llevó a cabo un benchmarking con el objetivo de optimizar los diversos procesos a reestructurar.",
      "Finalmente, se realizó un análisis adicional y una propuesta para la arquitectura de los distintos flujos, en colaboración con el ingeniero de procesos y el diseñador de servicios.",
    ],
    imagenes: [
      { key: "opiniones", alt: "Opiniones y hallazgos de 372 encuestados" },
      { key: "maze", alt: "Test Maze con mapa de calor" },
      { key: "loginComparacion", alt: "Flujo de login antiguo y nuevo" },
    ],
  },
  comentarios: {
    title: "Comentarios de usuarios del tótem",
    personas: [
      {
        name: "Sofia",
        quote: "“Que fuera más simple, menos pasos para llegar a lo que se quiere, fácil con la ayuda del ejecutivo”.",
        foto: "sofia",
      },
      {
        name: "María",
        quote: "“La comunicación es engorrosa. Cuando se vuelve a consultar la información se pierde.”",
        foto: "maria",
      },
      {
        name: "Juan",
        quote: "“Que sea más eficiente para reconocer al cliente cuando el chip del carnet está mal. Podría ser ingresar con RUT y fecha de nacimiento, para no tener que pasar por el mesón.”",
        foto: "juan",
      },
      {
        name: "Juliana",
        quote: "“Que cuando se equivoque en digitar algo se pueda borrar el error solamente y no todo el texto.”",
        foto: "juliana",
      },
    ],
  },
  contribucion: {
    title: "Mi contribución",
    intro:
      "Se establecieron y esbozaron nuevas experiencias de viaje ideales, y un nuevo aspecto visual (nuevo kit de interfaz de usuario basado en el sistema de diseño de Caja los Andes), fundamentado en investigación representada a través de diversos wireframes y prototipos. Todo ello en pos de alcanzar los objetivos primordiales del proyecto: que pueda ser autónomo y de manejo simple, sin la necesidad del apoyo de un ejecutivo.",
    viajes: [
      "Login e ingreso con datos biométricos al tótem.",
      "Consulta y actualización de medio de pago de la licencia médica.",
      "Menú interno de licencias médicas.",
      "Viaje de solicitudes en curso de licencias médicas.",
      "Viaje de certificados.",
      "Página de inicio y menú general.",
      "Solicitud de acreditación de cargas familiares.",
    ],
    etapas: [
      {
        title: "Rediseño del ingreso al tótem",
        imagen: "ingreso",
        items: [
          "Nueva interfaz que guía al usuario a ingresar al tótem a través de la huella y la cédula de identidad.",
          "Facilidad para ingresar al autoservicio, sin necesidad de entrar por “Mi sucursal”.",
          "Optimización de alternativas frente a falla de login (50% menos de iteraciones).",
        ],
      },
      {
        title: "Rediseño del Home",
        imagen: "home",
        items: [
          "Nueva interfaz tipo dashboard, donde el usuario podrá visualizar un resumen de productos activos.",
          "Personalización de recomendaciones y alerta de trámites pendientes.",
          "Menú lateral “fix” que ayuda a un acceso directo desde cualquier momento de la navegación.",
          "Personalización de publicidad con el recomendador de productos según perfil.",
        ],
      },
      {
        title: "Rediseño del viaje de licencias médicas",
        imagen: "licencias",
        items: [
          "Experiencia homologada a la web.",
          "Revisión simplificada del estado y de detalle.",
          "Estado de solicitudes fuera de flujo normal (por ej. requisitos pendientes).",
        ],
      },
      {
        title: "Rediseño de asignación familiar",
        imagen: "asignacion",
        items: [
          "Priorización de trámites: la pantalla principal muestra los trámites más importantes en orden de relevancia, facilitando el acceso a los beneficios del Estado.",
          "Simplificación de pasos: primero, validación de datos; luego, selección de cargas; y finalmente, confirmación de la acreditación.",
          "Pantalla de confirmación: informa al usuario sobre el registro exitoso de su carga, con acceso directo a la impresión del certificado correspondiente.",
          "Seguimiento de solicitudes: muestra el estado de todas las solicitudes realizadas, tanto en la web como en sucursal.",
        ],
      },
    ],
    resumen:
      "Las mejoras implementadas en la plataforma buscan optimizar la experiencia del usuario, haciéndola más sencilla, clara y eficiente. La priorización de información, la simplificación de pasos y la comunicación efectiva reducen la carga cognitiva y las confusiones, permitiendo a los usuarios acceder a los beneficios del Estado de manera más rápida y satisfactoria.",
  },
};
