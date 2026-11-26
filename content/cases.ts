// Casos de estudio — texto copiado tal cual de PORTFOLIO.md ("Copy para la página").
// La "Ficha técnica / respaldo" NO se publica (es para entrevistas).
// Texto entre **dobles asteriscos** se renderiza en <strong>.

export type Media = {
  label: string; // etiqueta visible "Imagen pendiente: …"
  src: string; // ruta esperada cuando exista la imagen
  alt: string; // texto alternativo ya redactado
  ratio?: string; // aspect-ratio CSS, p. ej. "16 / 9"
  optional?: boolean;
};

export type Stat = { value: string; label: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "media"; items: Media[] }
  | { type: "stats"; caption?: string; items: Stat[] }
  | { type: "timeline"; items: { year: string; title: string; text: string }[] }
  | { type: "note"; text: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type CaseSlug = "remesas" | "autocobro" | "buen-fin" | "tienda-novartis";

export type CaseStudy = {
  slug: CaseSlug;
  title: string;
  eyebrow: string;
  description: string; // <meta name="description">
  cardRole: string; // rol mostrado en la tarjeta de la Home (de la ficha rápida)
  tags: { label: string; sage?: boolean }[]; // etiquetas provisionales
  facts: { label: string; value: string }[];
  cover: Media;
  // Imagen de la tarjeta en el Home (con efecto cristal al hacer hover).
  // Solo se llena cuando el archivo ya existe en public/; si falta, se muestra
  // el recuadro "Imagen pendiente" con las medidas.
  card?: { image: string };
  sections: Section[];
};

const reto = "el-reto";
const resolvi = "como-lo-resolvi";
const resultado = "el-resultado";
const aprendi = "lo-que-aprendi";

export const cases: Record<CaseSlug, CaseStudy> = {
  remesas: {
    slug: "remesas",
    title: "De un flujo confuso a un proceso claro",
    eyebrow: "Retiro de Remesas · OXXO / Grupo Ti México",
    description:
      "Rediseño UX/UI del flujo de Retiro de Remesas en el punto de venta XPOS de OXXO: 2 flujos completos y más de 25 modales pensados para la carga cognitiva del cajero.",
    cardRole: "Diseñadora UX/UI dentro de una célula de desarrollo",
    tags: [{ label: "UX Research", sage: true }, { label: "Punto de venta" }],
    facts: [
      { label: "Empresa", value: "Grupo Ti México (cliente OXXO)" },
      { label: "Rol", value: "Diseñadora UX/UI dentro de una célula de desarrollo" },
      { label: "Duración", value: "6 meses" },
      { label: "Periodo", value: "Primer semestre de 2026" },
      { label: "Confidencialidad", value: "Cifras bajo NDA, no citables" },
    ],
    cover: {
      label: "Portada del caso Retiro de Remesas",
      src: "/assets/img/projects/remesas/cover.webp",
      alt: "Pantallas del flujo rediseñado de Retiro de Remesas en el punto de venta de OXXO.",
      ratio: "16 / 9",
    },
    card: { image: "/assets/img/projects/remesas/card.jpg" },
    sections: [
      {
        id: reto,
        title: "El reto",
        blocks: [
          {
            type: "p",
            text: "OXXO opera un sistema de punto de venta (XPOS) distribuido en miles de sucursales. Dentro del flujo de Retiro de Remesas, los cajeros abandonaban o cancelaban el servicio a medio camino: no era que el sistema fallara, era que no entendían qué estaba pasando. Cada negación del servicio significaba, para OXXO, perder la comisión y asumir un riesgo reputacional, la persona no podía acceder a su dinero y podía preferir cobrarlo en otro punto.",
          },
        ],
      },
      {
        id: resolvi,
        title: "Cómo lo resolví",
        blocks: [
          {
            type: "p",
            text: "Mi usuario principal era el cajero: alguien con una carga cognitiva enorme, completando la venta, cuidando que no le robaran y manteniendo la cara ante el cliente, todo al mismo tiempo. Diseñar para ese contexto significaba una sola cosa: lo que yo entregara no podía pedirle que pensara más de lo que ya estaba pensando.",
          },
          {
            type: "p",
            text: "Antes de proponer cualquier cambio visual, mapeé junto con el equipo de QA la arquitectura completa del sistema (XPOS en .NET + servicios transaccionales en Delphi/VCL) y todos los escenarios de entrega de dinero. No tuve canal directo con los cajeros, así que hice mi propia investigación de campo: fui a una tienda OXXO como clienta e intenté solicitar el servicio en tres ocasiones. En dos no me lo dieron; en la tercera sí, y ahí confirmé de primera mano que los mensajes de alerta se confundían con mensajes de error, y que las pantallas estaban saturadas de información.",
          },
          {
            type: "p",
            text: "Con eso rediseñé 2 flujos completos (Western Union/MoneyGram y OXXO a OXXO) y más de 25 modales: reorganicé la jerarquía visual, separé los datos del beneficiario de los del remitente, añadí una barra de progreso del paso en curso, reescribí los textos de alerta y, junto con el desarrollador, adapté la paleta a las limitaciones del motor VCL (no interpreta colores hexadecimales). También simplifiqué el modal de confirmación final: tenía tres botones (Sí, No y Cancelar); argumenté que Cancelar duplicaba una acción que ya existía en la pantalla principal y lo eliminé, dejando una decisión binaria clara.",
          },
          {
            type: "stats",
            items: [
              { value: "2", label: "flujos completos rediseñados" },
              { value: "+25", label: "modales" },
              { value: "3 → 2", label: "botones en el modal de confirmación" },
            ],
          },
          {
            type: "media",
            items: [
              {
                label: "Flujo “antes” (AS IS)",
                src: "/assets/img/projects/remesas/as-is.webp",
                alt: "Pantalla del flujo anterior (AS IS) donde cajero y cliente se confundían con mensajes ambiguos.",
                ratio: "4 / 3",
              },
              {
                label: "Mapa de arquitectura XPOS + Delphi/VCL",
                src: "/assets/img/projects/remesas/arquitectura.webp",
                alt: "Mapa de la arquitectura modular del sistema: XPOS en .NET y servicios transaccionales en Delphi/VCL.",
                ratio: "4 / 3",
              },
            ],
          },
        ],
      },
      {
        id: resultado,
        title: "El resultado",
        blocks: [
          {
            type: "p",
            text: "El flujo se validó con retroalimentación favorable en pruebas controladas en tiendas piloto de OXXO, observadas a distancia por videollamada. No tengo cifras de impacto a nivel nacional para citar aquí: el equipo, en general, nunca tuvo acceso a esas métricas específicas, independientemente de mi salida del proyecto. Lo que sí puedo sostener es el rigor del proceso: documento de cierre formal, heurísticas aplicadas y metodología AS IS/TO BE en cada pantalla.",
          },
          {
            type: "media",
            items: [
              {
                label: "Flujo “después” (TO BE)",
                src: "/assets/img/projects/remesas/to-be.webp",
                alt: "Pantallas del flujo rediseñado (TO BE), reorganizadas y con guías de proceso añadidas.",
                ratio: "16 / 9",
              },
            ],
          },
        ],
      },
      {
        id: aprendi,
        title: "Lo que aprendí",
        blocks: [
          {
            type: "p",
            text: "Mapear cada flujo de pago (dinero en gaveta vs. caja inteligente) me dio visibilidad real de los puntos de dolor: muchos mensajes eran ambiguos y no dejaban claro qué acción seguía. Como el único canal de retroalimentación era a través del Product Owner, decidí hacer mi propia investigación de campo como clienta para ver de primera mano qué tan complicado era cobrar una remesa. Esa exploración confirmó lo que ya se reportaba, pero también me reveló, desde la perspectiva del cliente, otras áreas de oportunidad que quedaron fuera del alcance de este proyecto. No siempre se puede aplicar un framework al pie de la letra, pero sí hace falta esa capacidad de observar el detalle, a veces dice más que una entrevista mediada por un intermediario.",
          },
        ],
      },
    ],
  },

  autocobro: {
    slug: "autocobro",
    title: "Nuevo Look & Feel",
    eyebrow: "Autocobro · OXXO / Grupo Ti México",
    description:
      "Nuevo Look & Feel y UI Kit para el autocobro (self-checkout) de OXXO: validado con 39 pruebas de usabilidad en Maze y en producción desde agosto de 2025.",
    cardRole: "Lideré el diseño del Look & Feel y la UI, co-desarrollé el UI Kit",
    tags: [{ label: "Design System" }, { label: "Pruebas de usabilidad", sage: true }],
    facts: [
      { label: "Empresa", value: "Grupo Ti México (cliente OXXO)" },
      { label: "Rol", value: "Lideré el diseño del Look & Feel y la UI, co-desarrollé el UI Kit" },
      { label: "Duración", value: "12 meses (MVP4 + MVP4.1)" },
      { label: "En producción desde", value: "Agosto de 2025" },
    ],
    cover: {
      label: "Portada del caso Autocobro",
      src: "/assets/img/projects/autocobro/cover.webp",
      alt: "Pantallas del nuevo Look & Feel del autocobro de OXXO en formato vertical y horizontal.",
      ratio: "16 / 9",
    },
    card: { image: "/assets/img/projects/autocobro/card.jpg" },
    sections: [
      {
        id: reto,
        title: "El reto",
        blocks: [
          {
            type: "p",
            text: "OXXO opera sistemas de autocobro (self-checkout) donde cualquier confusión del usuario se traduce directamente en filas más largas y más intervención de personal, justo lo que el autocobro busca reducir. El modal de \"Resumen de compra\" mostraba la cantidad y el monto de la compra **anterior** (pensado para que el colaborador detectara posibles robos), pero el siguiente cliente en la fila no tenía contexto de por qué aparecía esa información: no era su compra, y no sabía cómo cerrar el modal. Tocaba cualquier parte de la pantalla, escaneaba otro producto o se cambiaba de fila.",
          },
        ],
      },
      {
        id: resolvi,
        title: "Cómo lo resolví",
        blocks: [
          {
            type: "p",
            text: "Diseñé un estándar visual adaptable a dos formatos de pantalla en paralelo (vertical, el nuevo mobiliario, y horizontal, el actual) partiendo del grid del UI Kit, con un sistema modular por tipo de acción y el botón de pagar como el más grande y visible. Co-desarrollé el UI Kit con variables tokenizadas de color, tipografía y espaciado.",
          },
          {
            type: "media",
            items: [
              {
                label: "UI Kit / Look & Feel nuevo",
                src: "/assets/img/projects/autocobro/ui-kit.webp",
                alt: "UI Kit del nuevo Look & Feel del autocobro: ilustraciones, paleta de color y componentes.",
                ratio: "16 / 9",
              },
            ],
          },
          {
            type: "p",
            text: "Junto con mi compañera Sofi, validamos con 39 pruebas de usabilidad remotas en Maze, en solo 2 días, cuál de 3 variantes de la pantalla de \"Resumen de compra\" comunicaba mejor que había que tocar o escanear para continuar. Propuse específicamente la variante con una **X** para cerrar el modal, un patrón que se reconoce sin leer. Fue la ganadora, pero no sin iterar: los mapas de calor mostraron que 7 de 13 usuarios tocaban el total y el número de artículos creyendo que eran botones. Eliminé el contorno amarillo que esos elementos compartían con los botones de acción y, junto con desarrollo, acordamos que todo el modal funcionara como zona de cierre.",
          },
          {
            type: "stats",
            items: [
              { value: "39", label: "pruebas de usabilidad remotas en Maze" },
              { value: "2", label: "días para probar y presentar" },
              { value: "3", label: "variantes de “Resumen de compra”" },
            ],
          },
          {
            type: "media",
            items: [
              {
                label: "Las 3 variantes probadas en Maze",
                src: "/assets/img/projects/autocobro/variantes-maze.webp",
                alt: "Las tres variantes de la pantalla “Resumen de compra” probadas en Maze, una junto a otra.",
                ratio: "4 / 3",
              },
              {
                label: "Formato vertical vs. horizontal",
                src: "/assets/img/projects/autocobro/vertical-horizontal.webp",
                alt: "Comparación lado a lado del mismo diseño en formato de pantalla vertical y horizontal.",
                ratio: "4 / 3",
              },
            ],
          },
          {
            type: "p",
            text: "Para las alertas de audio, los sonidos genéricos de Windows no orientaban a nadie: creé yo misma las alertas de mensaje hablado en Adobe Audition (para no usar voces de terceros sin derechos), y descargué de una librería de sonidos las alertas de confirmación y error. Documenté toda la entrega en un Excel maestro con antes/después de cada pantalla, y compartí las especificaciones con los tres desarrolladores vía Figma Dev Mode. También creé un video de capacitación (narrador animado, apoyado con IA para guion y producido en After Effects/Premiere) para que el personal corporativo entendiera los cambios.",
          },
          {
            type: "media",
            items: [
              {
                label: "Frame del video de capacitación (opcional)",
                src: "/assets/img/projects/autocobro/video-capacitacion.webp",
                alt: "Fotograma del video de capacitación con narrador animado sobre el nuevo autocobro.",
                ratio: "16 / 9",
                optional: true,
              },
            ],
          },
        ],
      },
      {
        id: resultado,
        title: "El resultado",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "14 s", label: "vs. 17 s en promedio de las otras variantes" },
              { value: "6", label: "alertas de audio integradas a producción" },
            ],
          },
          {
            type: "p",
            text: "En la prueba interna en tienda piloto, observada en tiempo real, los usuarios ya no tocaron fuera del modal ni confundieron la zona de precios con botones. Se integraron 6 alertas de audio a producción. La comprensión quedó empatada entre las 3 variantes probadas, la opción de la X no era la más fácil de entender, pero sí la más rápida de ejecutar (14s frente a 17s en promedio de las otras); el Product Owner priorizó esa velocidad para reducir las filas en caja. OXXO recibió el UI Kit maestro como base para su nuevo lineamiento visual.",
          },
        ],
      },
      {
        id: aprendi,
        title: "Lo que aprendí",
        blocks: [
          {
            type: "p",
            text: "La lección más clara fue la importancia de ser muy explícita en las instrucciones de las pruebas, de lo contrario se introducen sesgos en los resultados. La segunda fue sobre coordinación: con solo 2 días para pruebas y presentación, todo el equipo tenía que estar en la misma sintonía sobre el objetivo. El video de capacitación fue una extensión natural de esa misma lección: un rediseño no está completo hasta que las personas que lo van a operar en el día a día lo entienden tan bien como quien lo diseñó.",
          },
        ],
      },
    ],
  },

  "buen-fin": {
    slug: "buen-fin",
    title: "+3,905% de revenue con una landing categorizada",
    eyebrow: "Buen Fin 2019 · Best Buy México",
    description:
      "Diseño y desarrollo de la landing de Buen Fin de Best Buy México: +3,905% de revenue en 2019 y +60% en 2020 evolucionando la fórmula con datos reales de Hotjar.",
    cardRole: "Diseñadora y desarrolladora web",
    tags: [{ label: "E-commerce" }, { label: "Diseño + código" }],
    facts: [
      { label: "Empresa", value: "Best Buy México" },
      { label: "Rol", value: "Diseñadora y desarrolladora web (diseño y desarrollo propios)" },
      { label: "A cargo", value: "Landing de 2019 y 2020" },
      { label: "Confidencialidad", value: "Sin restricción (Best Buy ya no opera en México)" },
    ],
    cover: {
      label: "Portada del caso Buen Fin",
      src: "/assets/img/projects/buen-fin/cover.webp",
      alt: "Landing de Buen Fin 2019 de Best Buy México con el carrusel de mejores ofertas.",
      ratio: "16 / 9",
    },
    sections: [
      {
        id: reto,
        title: "El reto",
        blocks: [
          {
            type: "p",
            text: "Buen Fin es la campaña de e-commerce más grande del año en México: cualquier decisión en la landing tiene un impacto amplificado por el volumen de tráfico de temporada. Antes de 2018, la URL de la campaña cambiaba cada año, lo que impedía medir o comparar el desempeño histórico.",
          },
        ],
      },
      {
        id: resolvi,
        title: "Cómo lo resolví",
        blocks: [
          {
            type: "timeline",
            items: [
              {
                year: "2018",
                title: "La base",
                text: "Antes de estar a cargo, participé junto con mi compañero en fijar la URL de la campaña de forma permanente e implementar GTM y SEO, para poder medir resultados a futuro.",
              },
              {
                year: "2019",
                title: "Mi primera campaña sola",
                text: "Tomé la landing a mi cargo, mi jefe renunció justo antes de iniciar el proyecto y el reemplazo tardó en llegar. Construí la landing a partir de wireframes, artes en Photoshop y un prototipo en Adobe XD, que después pasé a código (HTML/CSS/JS), reutilizando widgets ya aprobados para evitar vulnerabilidades. Junto con Marketing identificamos dos perfiles de usuario: quienes ya sabían qué producto querían, y quienes solo buscaban aprovechar ofertas. Para el segundo perfil diseñé un carrusel de mejores ofertas en la parte superior, rotándolo cada día conforme se agotaba el inventario, e implementé la campaña anticipada \"best fin\" definida por Marketing.",
              },
              {
                year: "2020",
                title: "Evolución con datos reales",
                text: "Con un año de comportamiento real en Hotjar, vi que el carrusel era lo primero en lo que la gente daba clic, pero las ofertas se \"perdían\" para quienes ya sabían qué comprar y no veían las ofertas complementarias (de mejor margen para el negocio). Por eso separé cada categoría en su propia landing hija (ej. bestbuy-pantallas) y agregué un timer de urgencia. Cuando Ventas conseguía mejores precios frente a otros retailers (como con el Nintendo Switch), yo respondía en dos frentes a la vez: diseñaba y programaba en Emarsys (la plataforma de CRM) el correo que comunicaba la baja de precio, y en paralelo ajustaba el precio en la página (sobre el CMS propio de Best Buy) e implementaba una estrategia de merchandising en el momento, como un banner o mejor posición en el home.",
              },
            ],
          },
          {
            type: "media",
            items: [
              {
                label: "Landing 2019 (FAQ tipo chat)",
                src: "/assets/img/projects/buen-fin/landing-2019.webp",
                alt: "Landing de Buen Fin 2019 con carrusel de mejores ofertas y preguntas frecuentes en formato de chat.",
                ratio: "4 / 3",
              },
              {
                label: "Landings por categoría 2020 (propuesta)",
                src: "/assets/img/projects/buen-fin/landings-categoria-2020.webp",
                alt: "Landings hijas por categoría de Buen Fin 2020 con timer de urgencia.",
                ratio: "4 / 3",
                optional: true,
              },
            ],
          },
        ],
      },
      {
        id: resultado,
        title: "El resultado",
        blocks: [
          {
            type: "stats",
            caption: "2019 vs. 2018",
            items: [
              { value: "+3,905%", label: "de revenue" },
              { value: "+98%", label: "de tráfico orgánico" },
              { value: "44%", label: "dio clic en promociones por precio (Hotjar)" },
            ],
          },
          {
            type: "p",
            text: "**2019:** +3,905% de revenue y +98% de tráfico orgánico frente al año anterior. Ese tráfico orgánico representó aproximadamente el 3.1% del revenue total de la landing. Según el mapa de calor de Hotjar (muestra de 2,000 usuarios), el 44% dio clic en la sección de promociones por precio.",
          },
          {
            type: "stats",
            caption: "2020 vs. 2019",
            items: [
              { value: "+60%", label: "de revenue" },
              { value: "+150%", label: "de sesiones" },
            ],
          },
          {
            type: "p",
            text: "**2020:** +60% de revenue y +150% de sesiones frente a 2019, atribuidos a la separación en landings por categoría y al timer de urgencia.",
          },
          {
            type: "note",
            text: "Son resultados de dos años distintos, cada uno medido contra el año inmediato anterior, no se suman entre sí.",
          },
        ],
      },
      {
        id: aprendi,
        title: "Lo que aprendí",
        blocks: [
          {
            type: "p",
            text: "2019 fue mi primera campaña completamente sola, fueron días sin dormir bien, pero muy satisfactorio ver el resultado. Lo que más valoro en retrospectiva no es solo ese primer resultado, sino lo que vino después: en 2020, en vez de repetir la fórmula que ya había funcionado, usé datos de comportamiento real para cuestionarla y evolucionarla. Sostener un resultado y hacerlo crecer es distinto a tener un solo golpe de suerte.",
          },
        ],
      },
    ],
  },

  "tienda-novartis": {
    slug: "tienda-novartis",
    title: "El diagnóstico que nadie había hecho",
    eyebrow: "Tienda Novartis",
    description:
      "Diagnóstico visual y de facturación de la Tienda Novartis: un UI Kit que unificó la identidad del sitio y una comunicación que bajó las quejas de facturación.",
    cardRole: "Web and UX Expert, Digital Hub",
    tags: [{ label: "Diagnóstico UX" }, { label: "Salud", sage: true }],
    facts: [
      { label: "Empresa", value: "Novartis" },
      { label: "Rol", value: "Web and UX Expert, Digital Hub (equipo de Transformación Digital)" },
      { label: "Periodo", value: "2021–2022" },
      { label: "Confidencialidad", value: "Sin restricción" },
    ],
    cover: {
      label: "Portada del caso Tienda Novartis",
      src: "/assets/img/projects/tienda-novartis/cover.webp",
      alt: "Sitio de la Tienda Novartis con los medicamentos organizados por especialidad.",
      ratio: "16 / 9",
    },
    sections: [
      {
        id: reto,
        title: "El reto",
        blocks: [
          {
            type: "p",
            text: "La Tienda Novartis elimina intermediarios en la compra de medicamentos, muchos de ellos costosos y cubiertos por aseguradoras que requieren la factura para trámites de reembolso. El sitio lo gestionaba un tercero (Farmalisto) y tenía dos problemas que diagnostiqué en momentos distintos durante mi tiempo ahí: inconsistencia visual, y falta de comunicación sobre el proceso de facturación.",
          },
        ],
      },
      {
        id: resolvi,
        title: "Cómo lo resolví",
        blocks: [
          { type: "h3", text: "Diagnóstico visual (inicio de 2021)" },
          {
            type: "p",
            text: "Mapeé las 10 URLs del sitio en un Excel con capturas y comentarios, apoyándome en heurísticas y reglas de accesibilidad, y además hice yo misma una compra real como clienta para revisar consistencia visual, accesibilidad y SEO de principio a fin. Encontré: paleta de colores no institucional, botones construidos con imágenes en vez de clases CSS, cuatro tipografías conviviendo en el sitio en vez de la definida institucionalmente, texto de producto compitiendo visualmente con el título, y textos encimados en mobile. Prioricé lo que bloqueaba el flujo de compra, especialmente la falta de contraste en precio y carrito, crítico en un sitio que vende medicamentos oftalmológicos. Con estos hallazgos construí un UI Kit (primero en Adobe XD, migrado a Figma cuando Farmalisto me indicó que no usaba XD) que la agencia implementó. Todo esto lo trabajé de cerca con el equipo de compliance, para que cambios como la categorización de medicamentos por especialidad cumplieran con COFEPRIS y no sugirieran automedicación.",
          },
          {
            type: "media",
            items: [
              {
                label: "Presentación “Mejoras del sitio Parte 1”",
                src: "/assets/img/projects/tienda-novartis/mejoras-parte-1.webp",
                alt: "Diapositiva de la presentación “Mejoras del sitio Parte 1” con hallazgos del diagnóstico visual.",
                ratio: "4 / 3",
              },
              {
                label: "UI Kit (propuesta)",
                src: "/assets/img/projects/tienda-novartis/ui-kit.webp",
                alt: "UI Kit de la Tienda Novartis con paleta institucional, tipografía y botones.",
                ratio: "4 / 3",
                optional: true,
              },
            ],
          },
          { type: "h3", text: "Diagnóstico de facturación (más adelante, mismo periodo)" },
          {
            type: "p",
            text: "La revisión mensual de llamadas al Call Center, una práctica recurrente, mostraba que la facturación era la queja más frecuente. Mapeé el flujo de compra paso a paso y detecté que en ningún punto se comunicaba que la factura llegaba después de la entrega, el sitio ni siquiera tenía una sección de Ayuda. Le pregunté directamente a Farmalisto, quien me explicó que la factura solo podía emitirse hasta 24 horas después de la entrega, por política de devoluciones, pero esa lógica nunca se comunicaba. Trabajé con la persona de contenido del equipo para redactar los textos y los llevamos al correo de confirmación y a una nueva sección de Ayuda.",
          },
          {
            type: "p",
            text: "Cuando mi carga de gestión creció (era responsable también de Medforum y sus landings), propuse delegar la ejecución y quedarme en coordinación y supervisión. La cuenta pasó a BNN, que hizo el arte del sitio y, después, un análisis de UX/UI más profundo para un rediseño del flujo de compra que yo propuse y puse en marcha, pero no vi concluido.",
          },
        ],
      },
      {
        id: resultado,
        title: "El resultado",
        blocks: [
          {
            type: "p",
            text: "El UI Kit unificó la identidad visual del sitio con la de Novartis y sirvió de base para el refresh posterior del look & feel. En las revisiones mensuales de llamadas, la facturación bajó gradualmente de estar entre las primeras quejas a ocupar posiciones intermedias, y el Call Center empezó a resolver esas consultas redirigiendo a los clientes a la sección de Ayuda. Hoy el sitio organiza los medicamentos por especialidad, en línea con la categorización que propuse y alineé con compliance.",
          },
        ],
      },
      {
        id: aprendi,
        title: "Lo que aprendí",
        blocks: [
          {
            type: "p",
            text: "Un patrón se repite en este caso y también en Remesas: antes de proponer una solución, valido el problema de primera mano, aquí haciendo yo misma una compra real para encontrar fallas que un reporte no necesariamente hubiera mostrado. La otra lección, más honesta, es sobre los límites de dirigir sin ejecutar: cuando mi carga de gestión creció y la cuenta pasó a BNN, mi contribución real fue diagnosticar y poner en marcha ese trabajo, no diseñarlo ni verlo terminado. Lo reconozco así, sin apropiarme de un resultado final que construyó otra agencia tiempo después.",
          },
        ],
      },
    ],
  },
};

// Orden circular: Remesas → Autocobro → Buen Fin → Tienda Novartis → Remesas
export const caseOrder: CaseSlug[] = ["remesas", "autocobro", "buen-fin", "tienda-novartis"];

export function neighbors(slug: CaseSlug) {
  const i = caseOrder.indexOf(slug);
  const n = caseOrder.length;
  return {
    prev: cases[caseOrder[(i - 1 + n) % n]],
    next: cases[caseOrder[(i + 1) % n]],
  };
}
