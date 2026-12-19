// Casos de estudio en ESPAÑOL — texto copiado tal cual de claude/<Caso>.md.
// La "Ficha técnica / respaldo" NO se publica (es para entrevistas), salvo la "Ficha de decisión"
// de los casos en formato editorial (causa raíz, alternativa descartada, trade-off), aprobada por Claudia.
// Texto entre **dobles asteriscos** se renderiza en <strong>.
// La versión en inglés (content/en/cases.ts) debe tener la misma estructura: npm run check:i18n

import type { CaseSlug, CaseStudy } from "../types";

const reto = "el-reto";
const resolvi = "como-lo-resolvi";
const resultado = "el-resultado";
const aprendi = "lo-que-aprendi";

export const cases: Record<CaseSlug, CaseStudy> = {
  remesas: {
    slug: "remesas",
    shortName: "Remesas",
    title: "De un flujo confuso a un proceso claro",
    eyebrow: "Retiro de Remesas · OXXO / Grupo Ti México",
    description:
      "Rediseño UX/UI del flujo de Retiro de Remesas en el punto de venta XPOS de OXXO: 5 pantallas críticas y un sistema de modales estandarizado entre XPOS y Delphi, pensados para la carga cognitiva del cajero.",
    cardRole: "Diseñadora UX/UI en célula de desarrollo",
    evidence: "5 pantallas · 2 tecnologías",
    facts: [
      { label: "Empresa", value: "Grupo Ti México (cliente OXXO)" },
      { label: "Rol", value: "Diseñadora UX/UI en célula de desarrollo" },
      { label: "Duración", value: "6 meses, primer semestre de 2026" },
    ],
    cover: {
      label: "Portada del caso Retiro de Remesas",
      src: "/img/pantallas/remesas/cover.webp",
      alt: "Video: un monitor muestra el flujo rediseñado de Retiro de Remesas en el punto de venta de OXXO, empezando por el aviso de privacidad con el indicador de pasos.",
      ratio: "16 / 9",
    },
    card: { image: "/img/fotos/proyectos/remesas.jpg" },
    brief: {
      quote: { text: "Se busca disminuir las fricciones en punto de venta.", cite: "Brief original del proyecto" },
      // Cifras del propio texto del caso (alcance del trabajo, no resultados)
      stats: {
        variant: "alcance",
        items: [
          { value: "5", label: "Pantallas rediseñadas" },
          { value: "6", label: "Tipologías de modal" },
          { value: "3", label: "Épicas de historias de usuario" },
          { value: "32", label: "Páginas del documento de cierre" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "El reto",
        paragraphs: [
          "OXXO es la cadena de tiendas de conveniencia más grande de México y América Latina, parte de FEMSA — con miles de sucursales operando el mismo sistema de punto de venta, XPOS. En el flujo de Retiro de Remesas, los cajeros negaban el servicio diciendo que \"no había sistema\" — sin que al inicio se supiera por qué.",
          "El Product Owner tenía una hipótesis: el flujo era demasiado tedioso y los mensajes en pantalla confundían a los cajeros. Validar esa hipótesis fue el primer paso del proyecto, antes de diseñar nada. Cada negación de servicio le costaba la comisión a OXXO y dejaba a la persona sin acceso a su dinero.",
        ],
        callout: {
          label: "Objetivo del rediseño",
          text: "Optimizar el flujo reorganizando la jerarquía visual de las pantallas e incorporando guías de progreso que faciliten la ejecución correcta en tienda — reduciendo la negación del servicio, la carga cognitiva del colaborador y mejorando la comprensión del proceso por parte del cliente.",
        },
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Restricciones",
        items: [
          "Dos entornos tecnológicos distintos conviviendo en el mismo flujo: XPOS (el punto de venta, construido en C# y XAML) y las interfaces hechas en Delphi — cualquier estándar visual tenía que funcionar en ambos.",
          "Delphi está compuesto por distintos temas para la interfaz, y estos temas solo admiten color en formato VCL (BGR), no hexadecimal — eso limitaba qué tan lejos podía llegar el rediseño visual en esa parte del flujo.",
          "Sin canal directo con los cajeros — hice mi propia investigación de campo (ver \"Cómo lo validé\").",
          "El cajero es el usuario real: carga cognitiva alta (vendiendo, cuidando que no le roben, atendiendo) — ninguna pantalla nueva podía pedirle pensar más de lo que ya pensaba.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "Mi rol",
        items: [
          { label: "Research & Discovery", text: "Análisis del comportamiento de cajeros y fricciones." },
          { label: "Diseño de Interacción", text: "Flujos optimizados." },
          { label: "Diseño Visual", text: "Sistema que mejora la identificación rápida de servicios y métodos de pago." },
          { label: "Validación de Usabilidad", text: "Heurísticas y accesibilidad aplicadas a cada pantalla." },
        ],
        note: "Alcance: 3 épicas de historias de usuario centradas en búsqueda, visualización de servicios y gestión de métodos de pago.",
      },
      {
        kind: "steps",
        id: resolvi,
        title: "Cómo lo resolví",
        steps: [
          {
            title: "Investigación",
            blocks: [
              {
                label: "Qué hice",
                text: "Sin canal directo con cajeros, validé el servicio de primera mano: un familiar en Estados Unidos me envió una remesa real y fui a cobrarla a una tienda OXXO — sesión de Mystery Shopper. En un primer intento me negaron el servicio; en un horario distinto sí lo procesaron, y pude ver el proceso completo de cerca.",
              },
              {
                label: "Cómo lo validé — lo que vi en tienda",
                text: "Aun sin ser hora pico, se formó fila mientras se completaba la transacción — evidencia directa de lo tardado que era el proceso para el cajero. Algunas de las pantallas que tuvo que llenar eran confusas: un campo se veía como si estuviera deshabilitado cuando en realidad sí requería información. Confirmé de primera mano que el proceso no era sencillo ni para el cliente ni para el cajero. En paralelo, mapeé junto con QA todos los flujos tal como los veía el cajero, en sesiones de mapeo en FigJam.",
              },
            ],
            media: {
              label: "Comprobante de la remesa real que cobré en OXXO (Mystery Shopper)",
              src: "/img/pantallas/remesas/mystery-shopper.webp",
              alt: "Comprobante de la remesa real que cobré en una tienda OXXO durante la sesión de Mystery Shopper, con el folio, el punto de pago y el total a recibir resaltados.",
              ratio: "4 / 5",
              size: "576 × 1024 px",
            },
          },
          {
            title: "Confirmando la hipótesis del PO",
            blocks: [
              {
                label: "Cómo lo validé con QA",
                text: "El mapeo confirmó que el flujo era tedioso y los mensajes confusos, y lo hizo específico: cada modal tenía un estilo visual distinto entre sí (inconsistencia visual), varios traían textos ambiguos que no dejaban claro qué acción seguía (textos confusos), había modales con una función que ya existía en otra pantalla (función repetida, como el botón \"Cancelar\" duplicado), y pantallas donde la información del remitente y del beneficiario aparecía mezclada en vez de separada (información revuelta). Ese mapeo alimentó directamente la matriz de casos de prueba de QA.",
              },
            ],
            pills: ["Inconsistencia visual", "Textos confusos", "Función repetida", "Información revuelta"],
            media: {
              label: "Mapa de flujos en FigJam hecho con QA",
              src: "/img/pantallas/remesas/mapa-flujos.webp",
              alt: "Mapa de flujos en FigJam hecho con QA: las pantallas de cada escenario de Retiro de Remesas en fila, separadas entre XPOS y Delphi.",
              ratio: "1720 / 899",
              size: "1720 × 899 px",
            },
          },
          {
            title: "5 pantallas, AS-IS → TO-BE",
            intro: "Con eso rediseñé 5 pantallas críticas del flujo (HU-02 a HU-06), cada una validada contra heurísticas de Nielsen y Gestalt.",
            screens: {
              label: "Pantallas rediseñadas",
              items: [
                {
                  name: "Aviso de Privacidad",
                  asIs: "Contenido legal competía visualmente con información operativa en un modal reducido.",
                  toBe: [
                    "Pantalla completa.",
                    "Indicador de pasos (1 de 4) que contextualiza el momento del proceso.",
                  ],
                  heuristics: ["Visibilidad del estado del sistema", "Minimalismo y jerarquía visual"],
                  image: {
                    label: "Aviso de Privacidad: antes y después",
                    src: "/img/pantallas/remesas/pantalla-1-aviso-privacidad.webp",
                    alt: "Antes: el aviso de privacidad aparece en un modal pequeño con scroll, encima de la pantalla de venta y su publicidad. Después: el aviso ocupa toda la pantalla, con el indicador “Paso 1 de 4” arriba y los botones Cancelar y Aceptar abajo.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Validación de Requisitos",
                  asIs: "Modal sobre la pantalla de venta, compitiendo con elementos promocionales; alta omisión de datos.",
                  toBe: [
                    "Checklist a pantalla completa.",
                    "Advertencia explícita (\"No pagues el retiro si los datos no coinciden. ¡Puede ser fraude!\").",
                  ],
                  heuristics: ["Prevención de errores", "Reconocimiento sobre recuerdo"],
                  image: {
                    label: "Validación de Requisitos: antes y después",
                    src: "/img/pantallas/remesas/pantalla-2-validacion-requisitos.webp",
                    alt: "Antes: una ventana pequeña pregunta si el cliente cuenta con los datos requeridos, con botones Sí y No, encima de la pantalla de venta y su publicidad. Después: checklist a pantalla completa con “Paso 2 de 4”, los tres requisitos marcados, un aviso de posible fraude y los botones Cancelar y Continuar.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Datos del Envío",
                  asIs: "Monto y beneficiario diluidos entre múltiples campos sin jerarquía.",
                  toBe: [
                    "Monto a entregar y nombre del beneficiario con mayor peso visual.",
                    "Botones de acción controlados por validación.",
                  ],
                  heuristics: ["Jerarquía visual y foco en la información crítica", "Prevención de errores"],
                  image: {
                    label: "Datos del Envío: antes y después",
                    src: "/img/pantallas/remesas/pantalla-3-datos-envio.webp",
                    alt: "Antes: ventana de Western Union con campos grises del mismo peso, monto pequeño y botones Consultar, Cancelar y Continuar al mismo nivel. Después: pantalla completa con “Paso 3 de 4” en tres bloques: consulta de la transferencia, datos del beneficiario con nombre y monto a entregar destacados, y verificación de la identificación con una imagen de guía; botones Cancelar y Continuar.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Datos del Beneficiario",
                  asIs: "Campos agrupados sin segmentación, alta carga cognitiva.",
                  toBeIntro: "Información organizada en 4 bloques claros:",
                  toBe: [
                    "Datos personales.",
                    "Dirección.",
                    "Identificación.",
                    "Datos del servicio.",
                  ],
                  heuristics: ["Agrupación y jerarquía visual (Gestalt)", "Reconocimiento sobre recuerdo"],
                  image: {
                    label: "Datos del Beneficiario: antes y después",
                    src: "/img/pantallas/remesas/pantalla-4-datos-beneficiario.webp",
                    alt: "Antes: formulario largo de Western Union en una ventana, con secciones amarillas y muchos campos pequeños. Después: pantalla completa con “Paso 4 de 4” en cuatro bloques ordenados (datos del beneficiario, dirección, identificación y datos adicionales), con marcas verdes en los campos validados y botones Cancelar y Continuar.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Transacción Exitosa",
                  asIs: "Confirmación genérica, sin guía sobre el paso siguiente.",
                  toBe: [
                    "Modal con mensaje directo de acción (\"Entregue el efectivo y el ticket al cliente\").",
                    "Validación explícita de impresión del ticket.",
                  ],
                  heuristics: ["Visibilidad del estado del sistema", "Guía explícita de acción"],
                  image: {
                    label: "Transacción Exitosa: antes y después",
                    src: "/img/pantallas/remesas/pantalla-5-transaccion-exitosa.webp",
                    alt: "Antes: ventana de texto plano “Transacción exitosa” con botones Sí y No iguales, junto a la publicidad. Después: mensaje centrado con ícono de éxito, la instrucción “Entrega el efectivo y el ticket al cliente” y botones No en rojo y Sí en verde.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
              ],
            },
          },
          {
            title: "Sistema de Modales",
            blocks: [
              {
                label: "Qué hice",
                text: "Más allá de las 5 pantallas, detecté que los modales y mensajes del sistema eran inconsistentes en tono, jerarquía y comportamiento entre XPOS y Delphi — dos tecnologías distintas conviviendo en el mismo flujo. OXXO ya tenía un lineamiento gráfico definido para XPOS, compartido en un PDF; mi trabajo fue adaptar ese lineamiento a Delphi, no crear uno desde cero. Me senté con los desarrolladores para identificar qué tema de Delphi era el más adecuado para reproducir la misma estructura que ya existía en el punto de venta (encabezado, mensaje principal, apoyo visual, acciones), incluyendo resolver la restricción de color (Delphi solo admite el formato VCL/BGR). El estándar adaptado cubre 6 tipologías: carga y procesamiento, validación y confirmación, advertencia y error, cancelación, mensajes informativos del proveedor (Western Union), e interacción con dispositivos (OCR, Caja Inteligente).",
              },
              {
                label: "Cómo lo validé",
                text: "Simplifiqué el modal de confirmación final — tenía tres botones (Sí, No, Cancelar); eliminé \"Cancelar\" por ser una acción duplicada, dejando una decisión binaria clara para reducir la carga del cajero en ese momento.",
              },
            ],
            media: {
              label: "Modal de confirmación: pantalla anterior vs. nueva",
              src: "/img/pantallas/remesas/sistema-modales.webp",
              alt: "Modal de confirmación antes y después: en la pantalla anterior, \"¿Están correctos los datos?\" con tres botones (Sí, No, Cancelar); en la nueva, \"Verifica los datos\" con solo dos (No y Sí).",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
        ],
      },
      {
        // De la "Ficha técnica / respaldo" de Remesas.md (publicación aprobada por Claudia, 2026-12-10)
        kind: "decision",
        label: "Ficha de decisión",
        items: [
          { term: "Causa raíz", text: "Mensajes de alerta confundidos con mensajes de error; pantallas saturadas; sin canal directo con cajeros." },
          { term: "Alternativa descartada", text: "Segunda propuesta de flujo con un paso adicional, más clara pero con más costo de desarrollo." },
          {
            term: "Trade-off asumido",
            text: "Se sacrificó pulido visual y claridad adicional a cambio de compatibilidad garantizada con las librerías VCL de Delphi (color BGR).",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "El resultado",
        items: [
          { title: "Validación cualitativa positiva", text: "En pruebas controladas en tiendas piloto de OXXO, observadas a distancia por videollamada." },
          {
            title: "Proceso colaborativo documentado",
            text: "Los flujos se compartieron con personal operativo para retroalimentación directa desde el contexto real de uso, y los ajustes derivados refinaron las soluciones antes del cierre.",
          },
          {
            title: "Sin cifra de impacto citable",
            text: "El equipo, en general, nunca tuvo acceso a métricas específicas a nivel nacional — independientemente de mi salida del proyecto.",
          },
          {
            title: "Entregable de cierre formal",
            text: "Documento de 32 páginas con AS-IS/TO-BE, heurísticas aplicadas y sistema de modales estandarizado, entregado a Grupo Ti México.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "Lo que aprendí",
        lead: "Cuando no hay canal directo con el usuario real, hay que crear uno propio.",
        paragraphs: [
          "Hacer mi propia investigación de campo como clienta (Mystery Shopper) —no solo confiar en lo que reportaba el Product Owner— confirmó los puntos de dolor ya conocidos y me reveló otros que quedaron fuera del alcance de este proyecto.",
          "La segunda lección fue de alcance: un modal aislado nunca es un problema aislado — al estandarizar los mensajes del sistema entre dos tecnologías distintas, entendí que la consistencia de un flujo vive tanto en las pantallas como en todo lo que las acompaña.",
        ],
      },
    ],
  },

  autocobro: {
    slug: "autocobro",
    shortName: "Autocobro",
    title: "Rediseño de Autocobro: un Look & Feel más atractivo y consistente",
    eyebrow: "Nuevo lineamiento gráfico · Autocobro · OXXO / Grupo Ti México",
    description:
      "Rediseño del Look & Feel y la UI del autocobro (self-checkout) de OXXO: UI Kit tokenizado, formatos vertical y horizontal, 6 alertas de audio y un modal validado con 39 pruebas de usabilidad en Maze. En producción desde agosto de 2025.",
    cardRole: "Dirigí el Look & Feel y la UI, co-desarrollé el UI Kit",
    evidence: "39 pruebas de usabilidad",
    facts: [
      { label: "Empresa", value: "Grupo Ti México (cliente OXXO)" },
      { label: "Rol", value: "Dirigí el diseño del Look & Feel y la UI, co-desarrollé el UI Kit" },
      { label: "Periodo", value: "Mi principal proyecto en GTIM, de forma continua desde febrero de 2023 hasta noviembre de 2025" },
      {
        label: "En producción",
        value: "Desde antes de mi llegada; el nuevo Look & Feel salió en agosto de 2025 (release 298.0)",
      },
    ],
    cover: {
      label: "Portada del caso Autocobro",
      src: "/img/pantallas/autocobro/cover.webp",
      alt: "Video: dos pantallas del autocobro de OXXO con el nuevo Look & Feel, una horizontal y una vertical, con el carrito, el total y los botones de pago.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/autocobro.jpg" },
    brief: {
      // Frase propia del caso (sin comillas ni fuente)
      quote: { text: "El reto central era rediseñar el sistema completo sin romper la operación." },
      stats: {
        variant: "resultado",
        items: [
          { value: "39", label: "Pruebas de usabilidad" },
          { value: "14 s", label: "Vs. 17 s de las otras" },
          { value: "6", label: "Alertas de audio" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "El reto",
        paragraphs: [
          "OXXO opera sistemas de autocobro (self-checkout) en sucursales seleccionadas, enfocadas en tiendas turísticas y ubicaciones estratégicas. Después del MVP1 co-desarrollé un UI Kit para las versiones siguientes, lo que nos dio consistencia de diseño y lineamientos establecidos — esa base fue justo lo que facilitó ajustar el nuevo Look & Feel: al tener tokens y variables ya definidos en Figma, actualizar la nueva versión fue mucho más rápido.",
          "El backlog de esa nueva versión había ido acumulando necesidades con el tiempo, y el reto central era rediseñar el sistema completo sin romper la operación.",
        ],
        callout: {
          label: "Un ejemplo: el modal de \"Resumen de compra\"",
          text: "Durante ese rediseño se identificaron varias áreas de mejora; una de ellas fue el modal de \"Resumen de compra\", que mostraba la cantidad y el monto de la compra **anterior** (pensado para que el colaborador detectara posibles robos), pero el siguiente cliente en la fila no tenía contexto de por qué aparecía esa información y no sabía cómo cerrarlo — justo el tipo de confusión que se traduce en filas más largas y más intervención de personal, lo contrario de lo que el autocobro busca.",
        },
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Restricciones",
        items: [
          "Fecha límite dura: el siguiente release salía el 8 de agosto de 2025 — si no se llegaba, había que esperar casi un mes al que seguía.",
          "Había que llevar a la nueva versión todas las pantallas de las versiones anteriores (venta a menores, Fast Food, cobro de servicios) y adaptarlas a dos formatos, vertical y horizontal, con resoluciones diferentes.",
          "Migración en paralelo de formato horizontal (original) a vertical (nuevo mobiliario) — sin modificar la lógica del flujo existente.",
          "Incorporar alertas de sonido sin presupuesto para voces de terceros.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "Mi rol",
        tags: ["Dirección de diseño", "Diseño de UI", "UI Kit tokenizado", "Pruebas de usabilidad"],
        paragraphs: [
          "Autocobro fue mi principal proyecto desde que entré a GTIM en febrero de 2023, aunque no el único. El equipo trabajaba bajo modelo Scrum: cada sprint tenía distintas historias según lo que tocara implementar, y así nombraban cada nueva implementación como un \"MVP\" — el autocobro ya estaba en producción cuando llegué. Participé en los MVPs siguientes, incluido el que incorporó el programa de lealtad, el menú de Fast Food y el cobro de servicios, antes de llegar al MVP4 + MVP4.1: el nuevo Look & Feel, en agosto de 2025, que es el foco de este caso. Fui responsable de diseño de Autocobro de forma continua hasta noviembre de 2025, con otros proyectos de punto de venta corriendo en paralelo.",
          "En el MVP4 dirigí el diseño del proyecto con tres desarrolladores ejecutando; mi compañera Sofi apoyaba en tareas puntuales cuando tenía espacio — las pruebas de usabilidad en Maze las hicimos juntas. Co-desarrollé el UI Kit con variables tokenizadas de color, tipografía y espaciado, además de piezas gráficas como iconografía y banners.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "Cómo lo resolví",
        intro:
          "Trabajamos en cascada durante los 6 meses de ideación y maduración del proyecto, basado en el backlog de necesidades de OXXO: se diseñaba, se validaba con el PO, y se mandaba a desarrollo guiado por las historias de cada sprint. Al final, pruebas de funcionamiento con QA y pruebas piloto en tiendas específicas — ahí fue donde detectamos el problema del modal de \"Resumen de compra\" que describo más abajo.",
        steps: [
          {
            title: "Benchmark competitivo",
            blocks: [
              {
                label: "Qué hice",
                text: "Durante este proyecto el benchmark competitivo fue una herramienta que usé de forma recurrente, no solo para una decisión puntual: revisé los autocobros de Aurrera, Soriana y Walmart para identificar patrones y la posición de elementos clave, como el botón de pagar — en los tres, abajo a la derecha, el más grande y visible del set — y así no rediseñar desde cero algo que el mercado ya tenía resuelto.",
              },
              {
                label: "Cómo lo validé",
                text: "Cuando el PO cuestionó por qué el botón de pagar iba abajo a la derecha (en e-commerce web suele ir arriba), sostuve la decisión con el benchmark y la Ley de Jakob: la gente ya trae un modelo mental de otros autocobros físicos, y diseñar contra ese modelo aumenta el error, no lo reduce. El botón se quedó ahí.",
              },
            ],
            media: {
              label: "Benchmark: autocobros de Aurrera, Soriana y Walmart",
              src: "/img/pantallas/autocobro/benchmark.webp",
              alt: "Benchmark de los autocobros de Aurrera, Soriana y Walmart: en los tres, el botón de pagar está abajo a la derecha y es el más grande.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Identificación de flujos",
            blocks: [
              {
                label: "Qué hice",
                text: "Antes de pasar a diseño, armé una presentación para el PO con el análisis completo del flujo vigente: qué pantallas se iban a ver afectadas por la nueva versión vertical, qué limitantes técnicas existían y cómo se podía resolver cada punto. Ahí mismo identificamos en qué puntos del flujo iban a aparecer las nuevas alertas visuales y auditivas, buscando mantener la privacidad del cliente sin dejar de informar al colaborador (cajero) de lo que estaba pasando en todo momento.",
              },
            ],
            media: {
              label: "Presentación para el PO: análisis de flujo, limitantes y pantallas afectadas por la versión vertical",
              src: "/img/pantallas/autocobro/presentacion-po.webp",
              alt: "Diapositiva de la presentación para el Product Owner con el análisis del flujo vigente, las limitantes técnicas y las pantallas afectadas por la versión vertical.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Nuevo Look & Feel: de 2D a 3D",
            blocks: [
              {
                label: "Qué hice",
                text: "Analicé la propuesta que el equipo de OXXO ya tenía y busqué referencias visuales de la identidad de marca — solo contaba con el brand book: los colores de OXXO y sus lineamientos generales, nada más específico. Partiendo de esas referencias armé un vision board y presenté dos propuestas de lineamiento gráfico: una más simple, que migraba lo que ya existía con una perspectiva 2D; y otra en estilo 3D, que fue la elegida porque las referencias gráficas de marca que OXXO compartió apuntaban a evocar una percepción amigable y de conexión con el cliente. Hice una paleta de colores para la iconografía, tomando variantes para los colores primarios, secundarios, etc. Los materiales gráficos se crearon sobre una retícula para las ilustraciones; los íconos existentes se mantuvieron y diseñé los nuevos que hicieron falta. Con todo esto, migré el UI Kit que ya existía desde el MVP1 a uno más robusto, con nuevos elementos y mejor documentado.",
              },
            ],
            media: {
              label: "UI Kit robusto: ilustraciones, paleta y componentes documentados",
              src: "/img/pantallas/autocobro/ui-kit.webp",
              alt: "UI Kit del nuevo Look & Feel del autocobro: ilustraciones en estilo 3D, paleta de color y componentes documentados.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Alertas de audio y GIFs",
            blocks: [
              {
                label: "Alertas de audio — Qué hice",
                text: "Creé las alertas de mensaje hablado en Adobe Audition (para no usar voces de terceros sin derechos) y descargué de una librería de sonidos las alertas de confirmación y error. 6 alertas de audio se integraron a producción.",
              },
              {
                label: "GIFs de alerta — Qué hice",
                text: "También diseñé GIFs animados para las alertas que necesitaban captar la atención del colaborador de inmediato — como \"Ayuda\" y la validación de venta de productos restringidos a menores — para que el autocobro fuera más llamativo justo en esos puntos críticos del flujo.",
              },
            ],
            media: {
              label: "Alerta animada: Ayuda / validación de venta restringida a menores",
              src: "/img/pantallas/autocobro/alertas.gif",
              alt: "Alerta animada del autocobro que pide la ayuda del colaborador para validar la venta de un producto restringido a menores.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Coordinación de áreas",
            blocks: [
              {
                label: "Qué hice",
                text: "Documenté toda la entrega en un Excel maestro con antes/después de cada pantalla y links a Figma — se volvió la fuente única de información para que desarrollo y QA no tuvieran que preguntarme uno por uno — y compartí las especificaciones vía Figma Dev Mode con los tres desarrolladores.",
              },
            ],
            media: {
              label: "Excel maestro de entrega: antes/después por pantalla y links a Figma",
              src: "/img/pantallas/autocobro/excel-maestro.webp",
              alt: "Excel maestro de entrega con el antes y después de cada pantalla y los links a Figma.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "El modal de \"Resumen de compra\"",
            intro:
              "Cuando se hicieron las pruebas piloto, identificamos que las personas se quedaban esperando mucho tiempo a que el modal se cerrara solo: tocaban la pantalla y no pasaba nada. Esto generó colas y tiempos de espera largos.",
            blocks: [
              {
                label: "Qué hice",
                text: "Junto con Sofi, validamos con 39 pruebas de usabilidad remotas en Maze, en 2 días, cuál de 3 variantes comunicaba mejor que había que tocar o escanear para continuar. Propuse la variante con una **X** para cerrar el modal, un patrón que se reconoce sin leer.",
              },
              {
                label: "Cómo lo validé — prueba de usabilidad",
                text: "Fue la ganadora, pero no sin iterar — los mapas de calor mostraron que 7 de 13 usuarios tocaban el total y el número de artículos creyendo que eran botones. Eliminé el contorno amarillo que esos elementos compartían con los botones de acción y, junto con desarrollo, acordamos que todo el modal funcionara como zona de cierre.",
              },
            ],
            feature: {
              label: "La prueba en Maze",
              stats: [
                { value: "39", label: "Pruebas en Maze" },
                { value: "2", label: "Días" },
                { value: "3", label: "Variantes" },
                { value: "7 / 13", label: "Tocaban el total" },
              ],
              media: [
                {
                  label: "Las 3 variantes de \"Resumen de compra\" probadas en Maze",
                  src: "/img/pantallas/autocobro/variantes-maze.webp",
                  alt: "Las tres variantes del modal \"Resumen de compra\" probadas en Maze, una junto a otra.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
                {
                  label: "El mismo diseño en formato vertical y horizontal",
                  src: "/img/pantallas/autocobro/vertical-horizontal.webp",
                  alt: "Comparación lado a lado del mismo diseño en formato de pantalla vertical y horizontal.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
              ],
            },
          },
        ],
      },
      {
        kind: "decision",
        label: "Ficha de decisión",
        items: [
          {
            term: "Decisión tomada",
            text: "Variante \"X\" para cerrar el modal, validada y ajustada con datos de Maze; posición del botón de pagar sostenida con benchmark + Ley de Jakob; estilo 3D del UI Kit elegido sobre una alternativa 2D más simple, por la percepción amigable que buscaba OXXO.",
          },
          {
            term: "Alternativa descartada",
            text: "Separar en dos pasos la decisión de tarjeta Spin + identificación (no se aprobó, criterio de menos clics del PO); propuesta de lineamiento gráfico 2D (se eligió la 3D).",
          },
          {
            term: "Trade-off asumido",
            text: "Se priorizó velocidad de ejecución (14 s) sobre la variante de mayor comprensión, por decisión del PO para reducir filas.",
          },
        ],
      },
      {
        kind: "split",
        id: "una-decision",
        title: "Una decisión que no salió como yo quería",
        paragraphs: [
          "Un modal le pedía al cliente dos decisiones a la vez: si tenía tarjeta Spin y cómo identificarse (tarjeta física o celular). Yo quería separarlas en dos pasos para bajar la carga cognitiva — el cliente de autocobro, a diferencia del cajero, no tiene a nadie que le dé contexto en el momento. El PO priorizó menos clics, un criterio interno de OXXO, y la decisión se quedó en un solo paso.",
        ],
        points: [
          {
            label: "Qué cambié en su lugar",
            text: "Ya que no se separó el paso, mejoré lo que sí podía controlar — jerarquía visual, proximidad entre los dos grupos de opciones, e iconos descriptivos para que cada decisión se leyera como un bloque distinto, no como una sola pregunta larga.",
          },
          {
            label: "Si lo volviera a hacer",
            text: "Llegaría con datos, no solo con el argumento de carga cognitiva. Una prueba rápida comparando ambas versiones (un paso vs. dos) habría dado al PO algo más concreto que medir contra \"menos clics\", en vez de dejarlo como una preferencia de criterio contra otra.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "El resultado",
        stats: [
          { value: "14 s", label: "Vs. 17 s promedio" },
          { value: "6", label: "Alertas en producción" },
          { value: "298.0", label: "Release a tiempo" },
        ],
        items: [
          {
            title: "Validación directa en tienda piloto",
            text: "Los usuarios ya no tocaron fuera del modal ni confundieron la zona de precios con botones.",
          },
          {
            title: "6 alertas de audio en producción",
            text: "Con guion propio para evitar derechos de voz de terceros.",
          },
          {
            title: "Comprensión empatada entre las 3 variantes probadas",
            text: "La opción de la X no era la más fácil de entender, pero sí la más rápida de ejecutar (14s frente a 17s en promedio de las otras) — el PO priorizó esa velocidad para reducir las filas en caja.",
          },
          {
            title: "OXXO adoptó el UI Kit maestro",
            text: "Como base de su nuevo lineamiento visual — la documentación quedó tan bien hecha que OXXO la pidió para su propia biblioteca interna — y el proyecto salió en la fecha límite.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "Lo que aprendí",
        lead: "Un patrón no es solo visual — a veces hay que ganárselo con datos, no con el argumento correcto.",
        paragraphs: [
          "La lección más clara del proyecto fue la importancia de ser muy explícita en las instrucciones de las pruebas de usabilidad, para no introducir sesgos en los resultados.",
          "La segunda, más honesta, viene del modal de la tarjeta Spin: cuando mi argumento de carga cognitiva no fue suficiente frente al criterio del PO, entendí que la evidencia específica pesa más que la razón general — es la misma lógica que después usé, con éxito, para defender la posición del botón de pagar con el benchmark de Walmart, Soriana y Sam's.",
        ],
      },
    ],
  },

  "buen-fin": {
    slug: "buen-fin",
    shortName: "Buen Fin",
    title: "+3,905% de revenue con una landing categorizada",
    eyebrow: "Buen Fin 2019 · Best Buy México",
    description:
      "Diseño y desarrollo de la landing de Buen Fin de Best Buy México: +3,905% de revenue en 2019 y +60% en 2020, separando cada categoría en su propia landing con productos complementarios.",
    cardRole: "Diseñadora y desarrolladora web",
    evidence: "+3,905% revenue",
    facts: [
      { label: "Empresa", value: "Best Buy México (la filial mexicana, que ya no opera)" },
      { label: "Rol", value: "Diseñadora y desarrolladora web — diseño y desarrollo propios" },
      { label: "A cargo", value: "De la landing en 2019 y 2020" },
    ],
    cover: {
      label: "Portada del caso Buen Fin",
      src: "/img/pantallas/buen-fin/cover.webp",
      alt: "Video: un monitor recorre la landing de Buen Fin de Best Buy México, del banner de promociones bancarias a las ofertas por categoría.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/buen-fin.jpg" },
    brief: {
      // Frase propia del caso (sin comillas ni fuente)
      quote: { text: "Cualquier decisión en la landing tiene un impacto amplificado por el volumen de tráfico de temporada." },
      // Cada año contra el año inmediato anterior (no se suman): el año va en la etiqueta
      stats: {
        variant: "resultado",
        items: [
          { value: "+3,905%", label: "Revenue 2019" },
          { value: "+98%", label: "Tráfico orgánico 2019" },
          { value: "+60%", label: "Revenue 2020" },
          { value: "+150%", label: "Sesiones 2020" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "El reto",
        paragraphs: [
          "El Buen Fin es la campaña de e-commerce más grande del año en México — equivalente al Black Friday, pero de varios días. Cualquier decisión en la landing tiene un impacto amplificado por el volumen de tráfico de temporada.",
          "Antes de 2018, la URL de la campaña cambiaba cada año, lo que impedía medir o comparar el desempeño histórico de una edición a otra.",
        ],
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Restricciones",
        items: [
          "Sin URL fija ni medición histórica antes de 2018 — no había con qué comparar el desempeño.",
          "Sin mentor ni título de UX todavía — tomé Buen Fin sola, apoyándome en la metodología que estaba explorando por mi cuenta, con meetups e información en internet.",
          "Dos perfiles de usuario distintos a atender en la misma landing: quienes ya sabían qué producto querían, y quienes solo buscaban aprovechar ofertas.",
          "Construcción propia: wireframes → artes en Photoshop → prototipo en Adobe XD → código (HTML/CSS/JS) sobre el CMS propio de Best Buy, reutilizando widgets ya aprobados para evitar vulnerabilidades.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "Mi rol",
        tags: ["Diseño web", "Prototipado", "Desarrollo front-end", "SEO y analítica"],
        paragraphs: [
          "2018: participé junto con mi jefe en fijar la URL de la campaña de forma permanente e implementar GTM y SEO, para poder medir resultados a futuro.",
          "2019 en adelante: cuando mi jefe se fue, yo era quien más conocía la plataforma, y el reemplazo apenas había llegado — como ya había sacado adelante el Hot Sale antes, me dieron la confianza para tomar Buen Fin a mi cargo por completo: diseño, prototipado y desarrollo.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "Cómo lo resolví",
        steps: [
          {
            title: "Buen Fin 2019",
            blocks: [
              {
                label: "Qué hice",
                text: "Construí la landing para los dos perfiles de usuario a la vez: arriba, un carrusel de mejores ofertas para quien solo buscaba aprovechar descuentos, rotado cada día conforme se agotaba el inventario; abajo, categorización por tipo de producto para quien ya sabía qué quería comprar. Implementé también la campaña anticipada \"best fin\", definida por Marketing.",
              },
              {
                label: "Cómo lo validé",
                text: "Con Marketing identificamos los dos perfiles antes de diseñar, y el carrusel se ajustaba en vivo según el inventario real disponible cada día de la campaña.",
              },
            ],
            media: {
              label: "Landing Buen Fin 2019: vista completa con el carrusel superior y la categorización por producto",
              src: "/img/pantallas/buen-fin/landing-2019.webp",
              alt: "Landing de Buen Fin 2019 de Best Buy México: carrusel de mejores ofertas arriba y categorización por tipo de producto abajo.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Buen Fin 2020",
            blocks: [
              {
                label: "Qué hice",
                text: "La landing con las ofertas solo vivía mientras duraba la campaña — de ahí saqué el análisis de Hotjar, correspondiente a ese periodo. El resto del año se apagaban las promociones y solo quedaba el SEO para mantener la página viva, normalmente con un mensaje agradeciendo a la clientela el buen resultado del año anterior y anticipando nuevas ofertas. Con un año de comportamiento real en Hotjar, vi que el carrusel era lo primero en lo que la gente daba clic, pero las ofertas complementarias (de mejor margen para el negocio) se perdían para quienes ya sabían qué comprar. Separé cada categoría en su propia landing hija (ej. bestbuy-pantallas), coloqué los productos complementarios (attach) directamente dentro de esas promociones por categoría, y agregué un timer de urgencia.",
              },
            ],
            media: {
              label: "Landing Buen Fin 2020: vista completa",
              src: "/img/pantallas/buen-fin/landing-2020.webp",
              alt: "Landing de Buen Fin 2020 de Best Buy México con las categorías separadas en landings hijas y el timer de urgencia.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
        ],
      },
      {
        kind: "decision",
        label: "Ficha de decisión",
        items: [
          {
            term: "Decisión tomada",
            text: "Landing categorizada + carrusel (2019); landings hijas por categoría + productos complementarios (attach) dentro de la promoción + timer de urgencia (2020).",
          },
          {
            term: "Alternativa descartada",
            text: "En 2020 se consideró mantener el carrusel único, que ya había funcionado el año anterior, pero se descartó porque el comportamiento en Hotjar mostraba que limitaba la exposición de las ofertas complementarias para quienes ya sabían qué querían comprar.",
          },
          {
            term: "Trade-off asumido",
            text: "2019, sin trade-off clásico (atendió dos perfiles de usuario a la vez); 2020, más esfuerzo de construcción a cambio de mejor exposición de oferta y margen.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "El resultado",
        items: [
          {
            title: "2019",
            text: "+3,905% de revenue y +98% de tráfico orgánico frente al año anterior. Ese tráfico orgánico representó ~3.1% del revenue total de la landing.",
          },
          {
            title: "2020",
            text: "+60% de revenue y +150% de sesiones frente a 2019, atribuidos a la separación en landings por categoría y a la estrategia de colocar productos complementarios en las promociones.",
          },
          {
            title: "Coordinación con Best Buy USA",
            text: "Coordiné operativamente con el equipo de Best Buy USA el tema de URL y SEO.",
          },
        ],
        note: "Son resultados de dos años distintos, cada uno medido contra el año inmediato anterior — no se suman entre sí.",
      },
      {
        kind: "learned",
        id: aprendi,
        title: "Lo que aprendí",
        lead: "Sostener un resultado y hacerlo crecer es distinto a tener un solo golpe de suerte.",
        paragraphs: [
          "2019 fue mi primera campaña completamente sola — días sin dormir bien, pero muy satisfactorio ver el resultado. Lo que más valoro en retrospectiva es lo que vino después: en 2020, en vez de repetir la fórmula que ya había funcionado, usé datos de comportamiento real para cuestionarla y evolucionarla.",
          "Curiosamente, fue en Best Buy donde conocí a Sofi — la misma compañera con la que, años después, validaría las pruebas de usabilidad de Autocobro en GTIM.",
        ],
      },
    ],
  },

  "tienda-novartis": {
    slug: "tienda-novartis",
    shortName: "Tienda Novartis",
    title: "De un sitio visualmente inconsistente a una experiencia que comunica lo que el cliente necesita saber",
    eyebrow: "Tienda Novartis · Novartis",
    description:
      "Diagnóstico continuo de la Tienda Novartis: un UI Kit que unificó la identidad visual del sitio con la de Novartis y una comunicación del proceso de facturación que bajó las quejas en el Call Center.",
    cardRole: "Web and UX Expert, Digital Hub",
    evidence: "UI Kit implementado",
    facts: [
      { label: "Empresa", value: "Novartis (Tienda Novartis, e-commerce de medicamentos)" },
      { label: "Rol", value: "Web and UX Expert, Digital Hub, equipo de Transformación Digital" },
      { label: "Periodo", value: "Responsabilidad continua durante toda mi estancia, 2021–2022" },
    ],
    cover: {
      label: "Portada del caso Tienda Novartis",
      src: "/img/pantallas/tienda-novartis/cover.webp",
      alt: "Video: un monitor recorre el sitio de la Tienda Novartis, con sus beneficios, la sección para pedir medicamentos y el botón de registro.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/tienda-novartis.jpg" },
    brief: {
      // Frase propia del caso (sin comillas ni fuente)
      quote: {
        text: "Tanto la claridad visual del sitio como la comunicación del proceso de facturación son piezas críticas para la confianza del cliente.",
      },
      // Sin cifras medidas en este caso: alcance del trabajo
      stats: {
        variant: "alcance",
        items: [
          { value: "10", label: "URLs diagnosticadas" },
          { value: "2", label: "Diagnósticos reales" },
          { value: "2", label: "Agencias dirigidas" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "El reto",
        paragraphs: [
          "La Tienda Novartis elimina intermediarios en la compra de medicamentos — muchos de ellos costosos y cubiertos por aseguradoras que piden la factura para trámites de reembolso. Ahí, tanto la claridad visual del sitio como la comunicación del proceso de facturación son piezas críticas para la confianza del cliente.",
          "Estuve a cargo de la calidad de esa experiencia durante todo mi paso por Novartis, con dos diagnósticos reales en momentos distintos: al inicio, un sitio con inconsistencia visual (colores, tipografía, botones, contraste); más adelante, un proceso de facturación que nunca se comunicaba al cliente y que se había vuelto una de las quejas más frecuentes del Call Center.",
        ],
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Restricciones",
        items: [
          "El sitio lo gestionaba un tercero (primero Farmalisto, después BNN para artes) — yo diagnosticaba y dirigía, no ejecutaba directamente el código ni los artes finales.",
          "Todo cambio debía cumplir con la regulación de COFEPRIS — por ejemplo, la categorización de medicamentos por especialidad tenía que evitar que el sitio sugiriera automedicación.",
          "La emisión de la factura dependía de un proceso técnico fijo (solo se podía emitir 24 horas después de la entrega, por política de devoluciones) que no se podía cambiar — la solución tenía que ser de comunicación, no de proceso.",
          "Carga de trabajo en paralelo: al mismo tiempo era responsable de Medforum y de las landings de social media de áreas terapéuticas, lo que eventualmente me llevó a delegar la ejecución de las mejoras de la tienda.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "Mi rol",
        tags: ["Diagnóstico UX", "Sistema de diseño", "Dirección de agencias", "Accesibilidad"],
        paragraphs: [
          "Fui Web and UX Expert, Digital Hub, dentro del equipo de Transformación Digital de Novartis, reportando a la Digital and E-Commerce Manager. Responsable de asegurar la calidad de la experiencia de Tienda Novartis a lo largo de toda mi estancia (2021–2022), haciendo diagnóstico continuo y dirigiendo a las agencias externas que ejecutaban.",
          "A medida que mi carga de trabajo creció, propuse a mi jefa delegar la ejecución de las mejoras de la tienda y quedarme en coordinación y supervisión — dando seguimiento por correo a cada cambio, con su estado actual y el esperado.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "Cómo lo resolví",
        steps: [
          {
            title: "Diagnóstico visual (inicio de 2021)",
            blocks: [
              {
                label: "Qué hice",
                text: "Al iniciar en Novartis, mapeé las 10 URLs de contenido del sitio (programa de lealtad, aviso de privacidad, términos y condiciones, página de producto, registro y proceso de compra) en un Excel con capturas de pantalla y comentarios por página, apoyándome en heurísticas y reglas de accesibilidad — y además hice yo misma una compra real como clienta para revisar consistencia visual, accesibilidad y SEO de principio a fin.",
              },
            ],
            media: {
              label: "Excel de diagnóstico “Mejoras del sitio Parte 1”: capturas y hallazgos por URL",
              src: "/img/pantallas/tienda-novartis/mejoras-parte-1.webp",
              alt: "Excel de diagnóstico “Mejoras del sitio Parte 1” con capturas de pantalla y hallazgos por cada URL del sitio.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Hallazgos y prioridades",
            blocks: [
              {
                label: "Cómo lo validé",
                text: "Presenté el diagnóstico primero a mi jefa, quien me respaldó para presentarlo directamente a Farmalisto y que implementaran las mejoras. Entre los hallazgos: paleta de colores no institucional, botones construidos con imágenes en vez de clases CSS, cuatro tipografías conviviendo en el sitio (Montserrat, Arial, Open Sans) en vez de la definida institucionalmente (Averta), uso inconsistente de texto en naranja para resaltar contenido, descripciones de producto compitiendo visualmente con el título, y textos encimados en mobile. Prioricé lo que bloqueaba el flujo de compra en desktop y mobile — en particular, la falta de contraste en el precio y el carrito, algo especialmente crítico en un sitio que vendía medicamentos oftalmológicos — y dejé para después mejoras menores como las descripciones de producto. En mi compra real también encontré una inconsistencia de términos: \"transporte\" en vez de \"envío\", la palabra con la que el usuario en México conecta más.",
              },
            ],
            media: {
              label: "Antes y después del sitio: paleta, tipografía, botones y contraste en precio y carrito",
              src: "/img/pantallas/tienda-novartis/antes-despues.webp",
              alt: "Capturas del sitio antes y después que muestran los hallazgos: paleta de color, tipografía, botones y contraste en el precio y el carrito.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Sistema de diseño: el UI Kit",
            blocks: [
              {
                label: "Qué hice",
                text: "Con estos hallazgos construí un UI Kit, primero en Adobe XD bajando los tokens de la identidad de Novartis, y lo migré a Figma cuando Farmalisto me indicó que no usaba Adobe XD, para facilitarles la implementación. Trabajé de cerca con el equipo de compliance para que propuestas como la categorización de medicamentos por especialidad cumplieran con COFEPRIS sin sugerir automedicación.",
              },
            ],
            media: {
              label: "UI Kit de Tienda Novartis: tokens de color, tipografía y botones",
              src: "/img/pantallas/tienda-novartis/ui-kit.webp",
              alt: "UI Kit de la Tienda Novartis con los tokens de la identidad de Novartis: paleta de color, tipografía Averta y botones.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Diagnóstico de facturación no comunicada",
            blocks: [
              {
                label: "Qué hice",
                text: "La revisión mensual de llamadas al Call Center —una práctica recurrente, no un hallazgo aislado— mostró que la facturación era la queja recurrente. Mapeé el flujo de compra tal como estaba (AS IS) con capturas paso a paso y detecté que en ningún punto del proceso se comunicaba que la factura llegaba después de la entrega. Le pregunté directamente a Farmalisto, quien me explicó el proceso técnico real: la factura solo podía emitirse hasta 24 horas después de la entrega, por política de devoluciones — pero esa lógica nunca se comunicaba al cliente.",
              },
              {
                label: "Cómo lo resolví",
                text: "Llevé el hallazgo con mi jefa a Farmalisto para comunicarlo en el correo de confirmación y agregarlo a la sección de Ayuda, que ya existía en el sitio. Trabajé de la mano con la persona de contenido del equipo para redactar esos textos — yo identifiqué la necesidad y dirigí la implementación con la agencia; los textos los creamos juntas.",
              },
            ],
          },
        ],
      },
      {
        kind: "decision",
        label: "Ficha de decisión",
        items: [
          {
            term: "Decisión tomada",
            text: "UI Kit propio para estandarizar color, tipografía, botones y terminología, en vez de corregir cada inconsistencia de forma aislada; agregar la explicación del ciclo de facturación en correo de confirmación + sección de Ayuda, en vez de intentar cambiar el proceso técnico de facturación en sí.",
          },
          {
            term: "Alternativa descartada",
            text: "Ajustar el flujo de compra directamente en el CMS para resolver la facturación — técnicamente mucho más difícil y lento que la solución de comunicación.",
          },
          {
            term: "Trade-off asumido",
            text: "Diagnosticar y dirigir en vez de ejecutar directamente, dado que el sitio lo operaba un tercero — soluciones de comunicación y estandarización visual (más rápidas vía agencia) en vez de cambios de proceso o de código más profundos.",
          },
        ],
      },
      {
        kind: "split",
        id: "los-limites",
        title: "Los límites de dirigir sin ejecutar",
        paragraphs: [
          "Cuando mi carga de gestión creció, propuse que la agencia (ya BNN) hiciera un análisis de UX/UI más profundo para un rediseño completo del flujo de compra. Coordiné el inicio de ese trabajo, pero no lo vi concluido — no puedo decir que yo lo diseñé, solo puse la primera piedra, porque pasó tiempo antes de ver los resultados y yo ya no estaba para verlo terminado.",
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "El resultado",
        items: [
          {
            title: "Farmalisto implementó el UI Kit completo",
            text: "Que unificó la identidad visual del sitio con la de Novartis y sirvió de base para el refresh posterior del look & feel.",
          },
          {
            title: "La facturación bajó gradualmente",
            text: "De estar entre las primeras quejas del Call Center a ocupar posiciones intermedias, en las revisiones mensuales de llamadas — y el Call Center empezó a resolver esas consultas redirigiendo a los clientes a la sección de Ayuda.",
          },
          {
            title: "Hoy el sitio organiza los medicamentos por especialidad",
            text: "Una categorización que se construyó en conjunto con la investigación de BNN, y a la que yo solo di seguimiento, aunque el hilo inicial de alinearla con compliance sí fue mío.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "Lo que aprendí",
        lead: "Antes de proponer una solución, valido el problema de primera mano.",
        paragraphs: [
          "En Remesas fue como clienta en tienda; aquí, haciendo yo misma una compra real en Tienda Novartis para encontrar fallas de contraste y terminología que un reporte o una revisión de pantallas no necesariamente hubiera mostrado — es un instinto que reconozco como propio y constante: no quedarme con lo que reportan terceros si puedo validarlo yo misma.",
          "La lección más honesta es sobre los límites de dirigir sin ejecutar: cuando mi carga de gestión creció y la cuenta pasó a BNN para el rediseño más profundo, mi contribución real fue diagnosticar y poner en marcha ese trabajo — no diseñarlo ni verlo terminado, y lo reconozco sin intentar apropiarme del resultado final.",
        ],
      },
    ],
  },
  // Proyecto personal (curso), no de cliente: fuera de caseOrder y de la grilla de Proyectos.
  // Se enlaza desde la tarjeta "Explorando IA aplicada" del Home.
  "cotizador-ia": {
    slug: "cotizador-ia",
    shortName: "Cotizador IA",
    title: "La IA redacta, las reglas deciden",
    eyebrow: "Cotizador Inteligente para Decoración con Globos · Proyecto personal",
    description:
      "Proyecto personal: cotizador para un negocio de decoración con globos que separa el motor de reglas, que calcula nivel y precio, del agente de IA en Microsoft Azure AI Foundry, que solo redacta la propuesta comercial.",
    cardRole: "Proyecto personal",
    evidence: "Prototipo funcional",
    facts: [
      { label: "Proyecto", value: "Proyecto final, curso Fundamentos de Inteligencia Artificial con Tecnologías Microsoft" },
      { label: "Cliente", value: "Cliente real: negocio de decoración con globos de un familiar" },
      {
        label: "Repositorio público",
        value: "github.com/claussfrank/cotizador-globos-ia",
        href: "https://github.com/claussfrank/cotizador-globos-ia",
      },
    ],
    cover: {
      label: "Portada del Cotizador con IA",
      src: "/img/pantallas/cotizador-ia/cover.webp",
      alt: "Video: un monitor muestra el Cotizador Inteligente para Decoración con Globos mientras se eligen las opciones del montaje, junto a la tarjeta de cotización y la propuesta comercial redactada por IA.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    brief: {
      // Frase propia del caso (sin comillas ni fuente)
      quote: { text: "La arquitectura separa quién decide de quién redacta." },
      // Sin métricas de uso real todavía: solo alcance del trabajo
      stats: {
        variant: "alcance",
        items: [
          { value: "6", label: "Etapas de RISE-OA" },
          { value: "4", label: "Niveles de paquete" },
          { value: "16", label: "Historias de usuario" },
          { value: "5", label: "Épicas" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "El reto",
        paragraphs: [
          "La cotización de montajes con globos se hacía a mano: la dueña interpretaba fotos de referencia, asignaba un nivel de paquete y calculaba el precio según su propio criterio. Eso generaba demoras, inconsistencia entre cotizaciones y una dependencia total del conocimiento de una sola persona — si ella no estaba, nadie más podía cotizar igual.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "Mi rol",
        tags: ["Investigación", "Reglas de negocio", "Arquitectura", "Prototipo"],
        paragraphs: [
          "Diseñé y apliqué un framework propio en seis etapas — **RISE-OA** (Reconocer, Investigar, Sistematizar, Escalar, Observar, Ajustar) — para adoptar IA de forma gradual sin perder control del proceso de negocio.",
          "Lo validé primero con un caso ficticio (Rinosoft) y después lo apliqué completo a este caso real, documentando reglas, diseñando la arquitectura y construyendo el prototipo funcional.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "Cómo lo resolví",
        steps: [
          {
            title: "Investigar",
            blocks: [
              {
                label: "Qué hice",
                text: "Entrevisté a la dueña del negocio para entender cómo cotiza hoy. Es el negocio de mi hermana, así que además de la entrevista conozco el proceso de primera mano por ayudarle en montajes.",
              },
              {
                label: "Hallazgo principal",
                text: "Había que separar la lógica de negocio de la IA, para que la IA nunca calculara el precio — esa decisión de arquitectura viene de aquí, no de la parte técnica.",
              },
            ],
          },
          {
            title: "Sistematizar",
            blocks: [
              {
                label: "Qué hice",
                text: "Convertí el conocimiento de la dueña en reglas documentadas (REGLAS-NEGOCIO.md): 4 niveles de paquete (Básico, Smart, Elite, Platinum), con la regla de que el atributo de mayor categoría define el nivel final; restricciones por tipo de estructura (ej. un aro o guirnalda no admite letreros ni mesa oro); porcentaje de intermediario configurable (hoy 35%, pero no fijo en código); y precios y catálogo viviendo en archivos de configuración, no en el código. 16 historias de usuario organizadas en 5 épicas.",
              },
            ],
          },
          {
            title: "Escalar",
            blocks: [
              {
                label: "Qué hice",
                text: "Construí cotizador-globos-ia, una aplicación web (Node.js + Express, motor de reglas en JavaScript, catálogo en JSON) conectada a un agente en Microsoft Azure AI Foundry. La arquitectura separa quién decide de quién redacta: el motor de reglas calcula nivel y precio; el agente de IA solo recibe esos datos ya calculados y redacta la propuesta comercial, la descripción del montaje y las observaciones — nunca inventa ni modifica un precio. El prompt maestro lo deja explícito: \"No debes inventar precios, modificar importes, cambiar niveles ni inventar servicios no incluidos.\"",
              },
            ],
            // Tarjeta arena sin cifras: diagrama → texto → pantalla
            feature: {
              media: [
                {
                  label: "Diagrama de arquitectura: interfaz → API → motor de reglas → reglas en JSON, y aparte el agente de IA solo para redactar",
                  src: "/img/pantallas/cotizador-ia/arquitectura.webp",
                  alt: "Diagrama de arquitectura del cotizador: la interfaz llama a la API, la API al motor de reglas que lee las reglas en JSON; por separado, el agente de IA solo redacta la propuesta.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
                {
                  label: "Pantalla del cotizador: formulario de personalización, tarjeta de cotización y propuesta comercial generada por IA",
                  src: "/img/pantallas/cotizador-ia/pantalla.webp",
                  alt: "Pantalla del cotizador con el formulario de personalización del montaje, la tarjeta de cotización y la propuesta comercial redactada por IA.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
              ],
            },
          },
        ],
      },
      {
        kind: "decision",
        label: "Ficha de decisión",
        items: [
          {
            term: "Decisión tomada",
            text: "Separar motor de reglas (decide) de agente de IA (redacta); reglas y precios en configuración, no en código.",
          },
          {
            term: "Trade-off asumido",
            text: "Priorizar la documentación completa de reglas de negocio antes de automatizar, aun cuando eso retrasó llegar a la parte de IA.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "El resultado",
        items: [
          {
            title: "Prototipo funcional",
            text: "Publicado en un repositorio público, con las 4 pantallas del flujo completo: personalización del montaje, cálculo en vivo, propuesta de IA, y descarga en Word.",
          },
          {
            title: "Sin métricas de uso real todavía",
            text: "El sistema no se ha medido en producción. En vez de inventar un resultado, dejé definidos los indicadores concretos para la siguiente etapa: tiempo por cotización, consistencia del precio entre dos personas cotizando el mismo caso, porcentaje de ediciones grandes sobre el texto de la IA, errores de clasificación de nivel, y conversión a contrato.",
          },
          {
            title: "Auditoría honesta del propio prototipo",
            text: "Al revisar el repositorio encontré discrepancias entre las reglas documentadas y lo que el código realmente hacía (una tabla de niveles desalineada, el porcentaje de intermediario fijo en vez de configurable, el motivo del nivel no se mostraba). Las dejé documentadas como acciones de mejora concretas, no las oculté.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "Lo que aprendí",
        lead: "La IA complementa un proceso de negocio, no sustituye sus reglas ni su criterio.",
        paragraphs: [
          "El riesgo real de este tipo de proyectos no es que la IA \"no sepa cotizar\" — es que alguien le dé esa decisión sin querer. Diseñar la frontera exacta entre lo que decide el motor de reglas y lo que redacta la IA fue la decisión de producto más importante del proyecto, más que cualquier elección técnica.",
          "Y seguir el framework en orden —entender antes de automatizar— es lo que me permitió auditar mi propio resultado sin inventar una métrica de éxito que todavía no tengo.",
        ],
      },
    ],
  },
};

// Orden circular: Remesas → Autocobro → Buen Fin → Tienda Novartis → Remesas
// Orden de las tarjetas en el Home (01–04) y de la navegación anterior/siguiente entre casos
