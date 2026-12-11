// Texto del Home en ESPAÑOL — copiado tal cual de claude/design-handoff/contenido/aboutMe.md.
// La versión en inglés (content/en/home.ts) debe tener la misma estructura: npm run check:i18n

import type { HomeContent } from "../types";

export const home: HomeContent = {
  hero: {
    name: "Claudia Franco",
    tagline: "Diseñadora UX que entiende la tecnología para conectar usuario y negocio.",
    cta: "Ver proyectos",
    roles: ["Diseñadora UX / UI", "Diseñadora web", "Diseñadora gráfica"],
  },

  about: {
    title: "Acerca de mí",
    lead:
      "Hola, soy Clau: investigo y analizo comportamientos para fundamentar decisiones, y eso me ayuda a construir interfaces funcionales que resuelven una necesidad, basándome en el diseño gráfico como lenguaje visual para comunicar la marca con claridad y coherencia.",
    leadNext:
      "Busco que mis propuestas conecten la ingeniería de desarrollo, las necesidades del usuario y los objetivos del negocio.",
    expedition: [
      "Para que esto no te resulte tan tedioso, piensa en mi portafolio como una salida al campo, al bosque o a cualquier lugar fuera de la ciudad: ahí afuera solo cuentas tú y las herramientas que llevas contigo. Cada proyecto, entonces, es una expedición distinta. Algunas ya están construidas y piden mejoras; otras empiezan desde cero. En algunas puedo proponer e implementar cambios; en otras, las restricciones técnicas y de negocio marcan qué tan lejos puedo llegar.",
      "Lo que nunca cambia es el objetivo: que cada decisión tenga una razón de ser, sin importar cuánto se mueva el terreno. Cuando el área de diseño, negocio y desarrollo se alinean, no solo se resuelve una necesidad, sino que el usuario vuelve a usar el producto sin tener que pensarlo dos veces.",
    ],
    // El último párrafo enlaza "ve directo a proyectos" → #proyectos
    closingBefore:
      "Por eso te invito a seguir leyendo y ver cómo esto se transforma en un producto o una nueva funcionalidad. Pero si llevas prisa, ",
    closingLink: "ve directo a proyectos",
    closingAfter: ", ahí puedes verlo con calma.",
    portraitAlt: "Claudia Franco sonriendo, con lentes y chamarra color crema, sentada en un vagón del metro.",
  },

  projects: {
    title: "Proyectos",
    intro:
      "Estas son algunas de las expediciones que he recorrido. Ninguna siguió la misma ruta: cada proyecto tuvo su propio terreno, sus propios riesgos y su forma de resolverse, pero eso nunca fue razón para detenerme. Siempre avanzo con lo que tengo y busco claridad conforme camino, casi siempre hablando con quien conoce el terreno mejor que yo. Entra a cada uno para ver cómo pensé el camino.",
  },

  lab: {
    label: "Explorando IA aplicada · Proyecto personal",
    title: "La IA redacta, las reglas deciden",
    text: "Cotizador Inteligente para Decoración con Globos. Separé el motor de reglas, que calcula nivel y precio, del agente de IA, que solo redacta la propuesta comercial.",
    // Sin enlace hasta que exista la página del proyecto (link: { label: "Ver proyecto", href: "/cotizador-ia" })
    media: {
      label: "Pantalla del cotizador",
      src: "/img/pantallas/cotizador-ia/cotizador.webp",
      alt: "Pantalla del Cotizador Inteligente para Decoración con Globos.",
      ratio: "4 / 3",
      size: "840 × 630 px",
    },
  },

  skills: {
    title: "Habilidades Blandas",
    intro:
      "Sin importar el destino, hay herramientas que no pueden faltar en la mochila. No digo que las domine todas al 100%, sigo trabajando en mi desarrollo personal, pero son las que no pueden faltar en un proyecto o una aventura. Por eso mis compañeros de expedición dicen que es fácil caminar a mi lado. He recibido varios comentarios en ese sentido.",
    items: [
      {
        icon: "boots",
        tool: "Botas",
        title: "Trabajo en equipo",
        text: "En un bosque, o en cualquier lugar lejos de la ciudad, tener los pies calientes y cómodos es crucial para seguir caminando, así de crucial es saber trabajar en equipo. Se construye con respeto, con escuchar de verdad y con colaboración activa. Mis compañeros de equipo son esas botas: sostienen mis decisiones, y en ellos me apoyo para que cada proyecto mejore.",
      },
      {
        icon: "map",
        tool: "Mapa",
        title: "Pensamiento estratégico",
        text: "El mapa da la vista completa del terreno. Es lo que hace el pensamiento estratégico: ver todo lo que tengo sobre la mesa y trazar la ruta más corta hacia el objetivo, sin perder de vista los retos y desafíos del camino.",
      },
      {
        icon: "lamp",
        tool: "Lámpara",
        title: "Persuasión",
        text: "La lámpara es la información que recojo en estudios o pruebas que realicé: la uso para alumbrar mis decisiones y explicar por qué el prototipo quedó así cuando lo presento. Por ejemplo, a veces necesito contextualizar a un desarrollador sobre el ajuste de un flujo, mostrándole en qué me basé para proponer ese cambio, eso ayuda a que empatice, y aunque a él le tome más tiempo, le va a cambiar la experiencia a alguien que ni conoce.",
      },
      {
        icon: "rope",
        tool: "Cuerda",
        title: "Resiliencia",
        text: "Es la cuerda que te sostiene cuando resbalas. No importa cuántas veces tropieces, lo que importa es seguir adelante porque en cualquier expedición y proyecto, la única constante es el cambio: el terreno se ajusta, el plan se ajusta, y no siempre en la dirección que esperabas. Parte de esto es también aprender qué batallas vale la pena dejar ir y cuáles hay que sostener.",
      },
      {
        icon: "compass",
        tool: "Brújula",
        title: "Empatía",
        text: "Es mi brújula. No solo apunta hacia el usuario, también hacia mi propio equipo. Si voy a pedir un ajuste grande, pienso en cómo afecta su trabajo y qué puedo darles para hacerlo más fácil: ya sea información en un formato que él use, enlaces directos a los cambios o los colores traducidos al lenguaje del sistema en el que están construyendo. Empatizo con el Product Owner: le doy, por ejemplo, un reporte o sustento de los beneficios que trae el cambio, para que pueda defenderlo ante el negocio. Y, sobre todo, con el usuario: entender en qué contexto está usando lo que diseñé, qué tan estresado está, qué está pasando alrededor de él en ese momento.",
      },
    ],
  },

  closing: {
    title: "¿Armamos la próxima",
    text:
      "Cada expedición me deja mejor preparada para la siguiente, y me encantaría que armemos la próxima juntos. Si quieres colaborar o sientes que puedo ayudarte a construir algo así de bueno, escríbeme, aquí abajo tienes mis datos de contacto.",
    primary: "Escríbeme un correo",
    secondary: "Llámame",
  },
};
