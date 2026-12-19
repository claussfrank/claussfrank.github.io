// Texto del Home en INGLÉS — copiado tal cual de claude/aboutMe_EN.md.
// Debe tener la misma estructura que content/es/home.ts. Revísalo con: npm run check:i18n

import type { HomeContent } from "../types";

export const home: HomeContent = {
  hero: {
    name: "Claudia Franco",
    tagline: "A UX designer who understands technology to connect users and business.",
    cta: "View projects",
    roles: ["UX / UI Designer", "Web designer", "Graphic designer"],
  },

  about: {
    title: "About Me",
    lead:
      "Hi, I'm Clau: I research and analyze behavior to ground decisions, and that helps me build functional interfaces that solve a real need, using graphic design as the visual language to communicate the brand clearly and coherently.",
    leadNext:
      "I look for my proposals to connect development engineering, user needs, and business goals.",
    expedition: [
      "To keep this from feeling tedious, think of my portfolio as a trip out to the field, the forest, or anywhere outside the city: out there, it's just you and the tools you brought with you. Each project, then, is a different expedition. Some are already built and need improvements; others start from zero. On some I can propose and implement changes; on others, technical and business constraints set how far I can go.",
      "What never changes is the goal: that every decision have a reason behind it, no matter how much the ground shifts. When design, business, and development come together, it doesn't just solve a need — the user comes back to the product without having to think twice.",
    ],
    // El último párrafo enlaza "go straight to Projects" → #proyectos
    closingBefore:
      "So I invite you to keep reading and see how this turns into a product or a new feature. But if you're in a hurry, ",
    closingLink: "go straight to Projects",
    closingAfter: " — you can take your time there.",
    portraitAlt: "Claudia Franco smiling, wearing glasses and a cream-colored jacket, sitting in a subway car.",
  },

  projects: {
    title: "Projects",
    intro:
      "These are some of the expeditions I've been on. None followed the same route: each project had its own terrain, its own risks, and its own way of getting solved, but that was never a reason to stop. I always move forward with what I have and look for clarity as I go, almost always talking to whoever knows the terrain better than I do. Click into each one to see how I thought through the path.",
  },

  lab: {
    label: "Exploring applied AI · Personal project",
    title: "AI drafts it, the rules decide it",
    text: "Smart Quoting Tool for Balloon Decoration. I separated the rules engine, which calculates the tier and price, from the AI agent, which only drafts the sales proposal.",
    link: { label: "View project", href: "/en/cotizador-ia" },
    media: {
      label: "Photo of the quoting tool in use",
      src: "/img/fotos/proyectos/cotizador-ia.jpg",
      alt: "A smiling woman in her living room uses the quoting tool on her phone; on the table, a basket of colorful balloons.",
      ratio: "4 / 3",
      size: "840 × 630 px",
    },
  },

  skills: {
    title: "Soft Skills",
    intro:
      "No matter the destination, there are tools you can't leave out of your pack. I won't say I've mastered all of these 100% — I'm still working on my personal growth — but these are the ones that can't be missing from a project or an adventure. That's why my fellow travelers say it's easy to walk alongside me. I've gotten more than a few comments to that effect.",
    items: [
      {
        icon: "boots",
        tool: "Boots",
        title: "Teamwork",
        text: "In a forest, or anywhere far from the city, keeping your feet warm and comfortable is crucial to keep walking — knowing how to work as a team is just as crucial. It's built with respect, truly listening, and active collaboration. My teammates are those boots: they hold up my decisions, and I lean on them to make every project better.",
      },
      {
        icon: "map",
        tool: "Map",
        title: "Strategic thinking",
        text: "The map gives you the full view of the terrain. That's what strategic thinking does: see everything on the table and chart the shortest route to the goal, without losing sight of the challenges along the way.",
      },
      {
        icon: "lamp",
        tool: "Lantern",
        title: "Persuasion",
        text: "The lantern is the information I gather from studies or tests I've run: I use it to light up my decisions and explain why the prototype turned out the way it did when I present it. For example, sometimes I need to give a developer context on adjusting a flow, showing them what I based that change on — that helps them empathize, and even if it takes them more time, it'll change the experience for someone they'll never meet.",
      },
      {
        icon: "rope",
        tool: "Rope",
        title: "Resilience",
        text: "It's the rope that holds you when you slip. It doesn't matter how many times you stumble — what matters is moving forward, because on any expedition or project, the only constant is change: the terrain shifts, the plan shifts, and not always in the direction you expected. Part of this is also learning which battles are worth letting go of and which ones are worth holding onto.",
      },
      {
        icon: "compass",
        tool: "Compass",
        title: "Empathy",
        text: "It's my compass. It doesn't just point toward the user — it also points toward my own team. If I'm going to ask for a big adjustment, I think about how it affects their work and what I can give them to make it easier: whether that's information in a format they use, direct links to the changes, or colors translated into the language of the system they're building in. I empathize with the Product Owner: I give them, for example, a report or evidence of the benefits the change brings, so they can defend it to the business. And, above all, with the user: understanding the context they're using what I designed in, how stressed they are, what's happening around them in that moment.",
      },
    ],
  },

  closing: {
    title: "Shall we plan the next one",
    text:
      "Every expedition leaves me better prepared for the next one, and I'd love for us to plan the next one together. If you want to collaborate, or feel like I could help you build something this good, write to me — my contact details are right below.",
    primary: "Email me",
    secondary: "Call me",
  },
};
