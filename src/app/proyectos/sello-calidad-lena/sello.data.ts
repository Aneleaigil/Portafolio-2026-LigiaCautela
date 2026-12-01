export const caso = {
  volver: "Volver a Productos digitales",
  tags: [
    { label: "Diseño de Producto", tone: "green" as const },
    { label: "Web" },
    { label: "Sector público" },
    { label: "Dashboard" },
    { label: "Formularios guiados" },
  ],
  title:
    "Rediseño del ecosistema digital del Sello Calidad de la Leña: de repositorio estático a herramienta de gestión",
  description:
    "Calidad de la Leña es un programa del Estado que certifica, mediante un sello oficial, a pequeños comerciantes de leña desde O'Higgins hasta Aysén que cumplen con los estándares de secado. Rediseñé su plataforma para unir en un solo lugar la postulación, la evaluación en terreno y las métricas de gestión.",
  meta: [
    { label: "Cliente", value: "Agencia de Sostenibilidad Energética", wide: true },
    { label: "Mi rol", value: "Diseñadora UX/UI" },
    { label: "Periodo", value: "2024 – 2025" },
    { label: "Plataforma", value: "Web" },
    { label: "Herramientas", value: "Por confirmar" },
  ],
  contexto: {
    title: "Contexto y Problemática",
    paragraphs: [
      "La plataforma existente era un repositorio lento y pesado. Recibía los reportes de terreno, pero no los procesaba ni los cruzaba con la postulación original, así que el trabajo de verdad ocurría fuera del sistema.",
      "Las postulaciones llegaban por un Google Form externo, los analistas re-digitaban la información y los evaluadores revisaban el cumplimiento en planillas Excel. Postulantes y evaluadores sufrían el mismo proceso largo, lento y frágil.",
    ],
    cards: [
      {
        number: "01",
        title: "Datos desconectados",
        text: "La postulación entraba por un Google Form externo y los analistas debían re-digitar todo en el sistema interno.",
      },
      {
        number: "02",
        title: "Sistema inoperante",
        text: "Un repositorio lento que guardaba los reportes de terreno sin procesarlos ni compararlos con la postulación.",
      },
      {
        number: "03",
        title: "Análisis manual en Excel",
        text: "Como el sistema no cruzaba datos, los evaluadores consolidaban y verificaban el cumplimiento en planillas.",
      },
    ],
  },
  desafio: {
    label: "DESAFÍO UX",
    text: "Transformar un repositorio estático en una herramienta de gestión inteligente que centralice postulación, evaluación en terreno y métricas en una sola plataforma automatizada.",
  },
  proceso: {
    title: "PROCESO",
    etapas: [
      {
        chip: "Research",
        tone: "blue" as const,
        items: [
          { label: "Qué hice", text: "Entrevistas y un análisis en profundidad de la plataforma existente." },
          { label: "Con quién", text: "Los tres actores clave del programa: postulantes, ejecutivos de revisión y evaluadores de terreno." },
          { label: "Qué encontré", text: "Formularios difíciles de completar sin ayuda, cargas de imágenes que tomaban un día completo y un sistema que se cerraba a mitad de un reporte." },
        ],
      },
      {
        chip: "User journeys",
        tone: "blue" as const,
        items: [
          { label: "Qué hice", text: "Mapeé el proceso actual y diseñé nuevos journeys para cada actor." },
          { label: "Qué decidí", text: "Centralizar la información en una sola plataforma en lugar de formularios, correos y planillas sueltas." },
          { label: "Resultado", text: "Analistas y evaluadores ven el ciclo completo de cada postulante. Además, se acortó el proceso de postulación y los stakeholders ganaron visibilidad de las métricas del sistema." },
        ],
      },
      {
        chip: "Diseño",
        tone: "pink" as const,
        items: [
          { label: "Qué hice", text: "Lideré el diseño en tres etapas: nuevos flujos, rediseño del sistema e innovación UX. Incluye registro, postulación guiada, dashboard del analista, perfil del analista de terreno y dashboard para stakeholders." },
          { label: "Qué decidí", text: "Convertir formularios complejos en flujos guiados de 4 y 3 pasos, con consulta de datos en tiempo real." },
          { label: "Resultado", text: "Rediseño completo de los dos grandes flujos (analista y evaluador), traspaso del Google Form al sistema, digitalización de las planillas Excel y dashboards para los evaluadores del programa." },
        ],
      },
    ],
  },
  rol: {
    chip: "Mi rol",
    title: "Tres etapas, de los nuevos flujos a la innovación UX",
    etapas: [
      {
        chip: "ETAPA 1",
        tone: "blue" as const,
        title: "Implementación de nuevos flujos",
        items: [
          { title: "Registro simplificado por RUT" },
          { title: "Digitalización del formulario en 6 pasos" },
          { title: "Control de roles (RBAC)" },
          { title: "Dashboards de métricas operativas" },
        ],
      },
      {
        chip: "ETAPA 2",
        tone: "green" as const,
        title: "Rediseño y optimización",
        items: [
          { title: "Nueva arquitectura del sistema" },
          { title: "Ficha 360° del postulante" },
          {
            title: "Herramientas para evaluadores en terreno",
            text: "Reporte de verificadores (fotos y video) y calculadoras de humedad.",
          },
        ],
      },
      {
        chip: "ETAPA 3",
        tone: "orange" as const,
        title: "Innovación UX",
        items: [
          {
            title: "Estrategia de migración de datos",
            text: "Carga masiva de registros históricos (~400 CPBs con sello vigente).",
          },
          { title: "Experiencia fluida para usuarios antiguos" },
          {
            title: "Sincronización de procesos de renovación",
            text: "Cumplimiento histórico del estándar.",
          },
        ],
      },
    ],
  },
  journeys: {
    title: "Del proceso antiguo a los nuevos journeys",
    description:
      "Así funcionaba el proceso antes del rediseño y así quedan los recorridos de postulantes, analistas y evaluadores.",
    items: [
      { title: "Viaje del postulante", alt: "Viaje del postulante en Sello Calidad de la Leña" },
      { title: "Viaje del perfil analista revisor", alt: "Viaje del perfil analista revisor en Sello Calidad de la Leña" },
      { title: "Viaje del evaluador en terreno", alt: "Viaje del perfil evaluador en terreno en Sello Calidad de la Leña" },
    ],
  },
  testimonios: {
    title: "Lo que nos contaron",
    grupos: [
      {
        title: "Usuarios postulantes",
        tone: "indigo" as const,
        personas: [
          {
            initial: "C",
            name: "Carlos",
            role: "Postulante",
            quote:
              "“Usualmente me ayuda a llenar el formulario mi nieto o alguien del programa porque es muy complicado para mí.”",
          },
          {
            initial: "J",
            name: "José",
            role: "Postulante",
            quote:
              "“Es un proceso largo, ya que se piden muchos datos que a veces no tengo a la mano, por lo cual me demoro en hacerlo. Ojalá fuera más corto, que no se pidieran tantos datos.”",
          },
        ],
      },
      {
        title: "Usuarios evaluadores en terreno",
        tone: "pink" as const,
        personas: [
          {
            initial: "C",
            name: "Camila",
            role: "Evaluadora",
            quote:
              "“La carga de las imágenes en el sistema es muy lenta, me demoro todo un día y a veces se cae el sistema y debo iniciar de nuevo.”",
          },
          {
            initial: "J",
            name: "Juan",
            role: "Evaluador",
            quote:
              "“Es difícil de usar el sistema, a veces me pierdo de dónde estaba. Se me cierra solo el sistema donde estaba ingresando los datos y debo volver a iniciar de nuevo a subir el informe.”",
          },
        ],
      },
    ],
  },
  pantallas: {
    chip: "Mi aporte",
    title: "Las pantallas detrás de cada etapa",
    description: "Detalle de los módulos que diseñé en las etapas 1 y 2.",
    filas: [
      {
        numero: "01",
        chip: "ETAPA 1",
        tone: "blue" as const,
        title: "Login y registro básico",
        text: "Nueva interfaz para registrarse o recuperar datos antes de postular. El video muestra el registro de una persona jurídica.",
        media: { type: "video" as const },
        reverse: false,
      },
      {
        numero: "02",
        chip: "ETAPA 1",
        tone: "blue" as const,
        title: "Postulación al programa",
        text: "Un formulario guiado paso a paso, con tips e información clave para que la postulación salga bien a la primera.",
        media: { type: "placeholder" as const, label: "Video / GIF: proceso de postulación", height: 400 },
        reverse: true,
      },
      {
        numero: "03",
        chip: "ETAPA 1",
        tone: "blue" as const,
        title: "Dashboard de análisis de postulaciones",
        text: "Perfil analista: resumen de centros postulantes por etapa (pendiente de corrección, sello vigente, por renovar, centros nuevos), lista de casos urgentes y un menú de navegación persistente.",
        media: { type: "placeholder" as const, label: "Video / GIF: dashboard del analista", height: 400 },
        reverse: false,
      },
      {
        numero: "04",
        chip: "ETAPA 2",
        tone: "green" as const,
        title: "Perfil analista de terreno",
        items: [
          "Dashboard operativo con tareas por prioridad y estado.",
          "Formularios complejos reestructurados en flujos guiados de 4 y 3 pasos, con consulta de datos en tiempo real.",
          "Visibilidad 360° del historial de fiscalizaciones y datos técnicos para emitir informes de evaluación al instante.",
          "Módulo administrativo que digitaliza pagos y actividades extra, elimina el correo del proceso y permite ajustar volumen y cobertura en tiempo real.",
        ],
        media: { type: "placeholder" as const, label: "Video: perfil analista de terreno", height: 460 },
        reverse: true,
      },
    ],
  },
  resultados: {
    title: "Resultados",
    items: [
      { valor: "1 plataforma", texto: "Postulación, evaluación en terreno y métricas de gestión en un mismo lugar." },
      { valor: "3 perfiles", texto: "Postulantes, analistas y evaluadores con una vista del ciclo completo." },
      { valor: "Sin correos", texto: "Pagos y actividades extra se gestionan dentro de la plataforma." },
      {
        valor: "Entrega más rápida",
        texto: "El rediseño aceleró de forma significativa la entrega del Sello de Calidad.",
        destacado: true,
      },
    ],
  },
};
