// Casos de estudio en INGLÉS — texto copiado tal cual de claude/<Caso>_EN.md.
// Debe tener la misma estructura que content/es/cases.ts (mismas secciones, bloques,
// viñetas e imágenes, en el mismo orden). Revísalo con: npm run check:i18n
// Los id de sección se quedan en español: son las anclas, iguales en los dos idiomas.
// Textos que no vienen en los documentos (alt de imágenes, etiquetas, metadescripción):
// redactados por Claude. En Remesas, revisados y ajustados por encargo de Claudia (2026-12-10).

import type { CaseSlug, CaseStudy } from "../types";

const reto = "el-reto";
const resolvi = "como-lo-resolvi";
const resultado = "el-resultado";
const aprendi = "lo-que-aprendi";

export const cases: Record<CaseSlug, CaseStudy> = {
  remesas: {
    format: "editorial",
    slug: "remesas",
    shortName: "Remittances",
    title: "From a confusing flow to a clear process",
    eyebrow: "Remittance Withdrawal · OXXO / Grupo Ti México",
    description:
      "UX/UI redesign of the Remittance Withdrawal flow in OXXO's XPOS point of sale: 5 critical screens and a standardized modal system across XPOS and Delphi, designed around the cashier's cognitive load.",
    cardRole: "UX/UI Designer in the development cell",
    evidence: "5 screens · 2 technologies",
    facts: [
      { label: "Company", value: "Grupo Ti México (OXXO client)" },
      { label: "Role", value: "UX/UI Designer in the development cell" },
      { label: "Duration", value: "6 months, first half of 2026" },
    ],
    cover: {
      label: "Cover of the Remittance Withdrawal case",
      src: "/img/pantallas/remesas/cover.webp",
      alt: "Screens of the redesigned Remittance Withdrawal flow in OXXO's point of sale.",
      ratio: "16 / 9",
      video: {
        src: "/img/pantallas/remesas/cover.mp4",
        poster: "/img/pantallas/remesas/cover.jpg",
      },
    },
    card: { image: "/img/fotos/proyectos/remesas.jpg" },
    brief: {
      quote: { text: "The goal is to reduce friction at the point of sale.", cite: "Original project brief" },
      stats: {
        variant: "alcance",
        items: [
          { value: "5", label: "Screens redesigned" },
          { value: "6", label: "Modal types" },
          { value: "3", label: "User-story epics" },
          { value: "32", label: "Closing document pages" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "The Challenge",
        paragraphs: [
          "OXXO is the largest convenience store chain in Mexico and Latin America, part of FEMSA — with thousands of stores running the same point-of-sale system, XPOS. In the Remittance Withdrawal flow, cashiers were denying the service, telling customers \"there's no system\" — without anyone initially knowing why.",
          "The Product Owner had a hypothesis: the flow was too tedious and the on-screen messages confused cashiers. Validating that hypothesis was the project's first step, before designing anything. Every denied service cost OXXO its commission and left the customer without access to their money.",
        ],
        callout: {
          label: "Redesign goal",
          text: "Optimize the flow by reorganizing the visual hierarchy of the screens and adding progress guides that support correct execution in-store — reducing service denial, the cashier's cognitive load, and improving the customer's understanding of the process.",
        },
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Constraints",
        items: [
          "Two different technology environments coexisting in the same flow: XPOS (the point-of-sale system, built in C# and XAML) and the interfaces built in Delphi — any visual standard had to work in both.",
          "Delphi is made up of different interface themes, and these themes only support color in VCL (BGR) format, not hexadecimal — that limited how far the visual redesign could go in that part of the flow.",
          "No direct channel to cashiers — I conducted my own field research (see \"How I validated it\").",
          "The cashier is the real user: high cognitive load (selling, watching for theft, attending customers) — no new screen could ask them to think any harder than they already did.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "My Role",
        items: [
          { label: "Research & Discovery", text: "Analyzing cashier behavior and friction points." },
          { label: "Interaction Design", text: "Optimized flows." },
          { label: "Visual Design", text: "A system that improves quick identification of services and payment methods." },
          { label: "Usability Validation", text: "Heuristics and accessibility applied to each screen." },
        ],
        note: "Scope: 3 epics of user stories centered on search, service visualization, and payment method management.",
      },
      {
        kind: "steps",
        id: resolvi,
        title: "How I Solved It",
        steps: [
          {
            title: "Research",
            blocks: [
              {
                label: "What I did",
                text: "With no direct channel to cashiers, I validated the service firsthand: a family member in the United States sent me a real remittance, and I went to collect it at an OXXO store — a Mystery Shopper session. On a first attempt, I was denied the service; at a different time, it was processed, and I was able to see the whole process up close.",
              },
              {
                label: "How I validated it — what I saw in-store",
                text: "Even though it wasn't peak hours, a line formed while the transaction was being completed — direct evidence of how slow the process was for the cashier. Some of the screens he had to fill out were confusing: one field looked disabled when it actually required information. I confirmed firsthand that the process wasn't simple for either the customer or the cashier. In parallel, I mapped out every flow exactly as the cashier saw it, together with QA, in FigJam mapping sessions.",
              },
            ],
            media: {
              label: "Mystery Shopper session at an OXXO store",
              src: "/img/fotos/remesas/mystery-shopper.jpg",
              alt: "Mystery Shopper session: collecting a real remittance at an OXXO store.",
              ratio: "4 / 3",
              size: "840 × 630 px",
              optional: true,
            },
          },
          {
            title: "Confirming the PO's hypothesis",
            blocks: [
              {
                label: "How I validated it with QA",
                text: "The mapping confirmed that the flow was tedious and the messages confusing, and it made that specific: every modal had a different visual style from the next (visual inconsistency), several carried ambiguous text that didn't make clear what action came next (confusing text), some modals had a function that already existed on another screen (duplicate function, like a repeated \"Cancel\" button), and some screens showed the sender's and recipient's information mixed together instead of separated (scrambled information). That mapping fed directly into QA's test case matrix.",
              },
            ],
            pills: ["Visual inconsistency", "Confusing text", "Duplicate function", "Scrambled information"],
            media: {
              label: "Flow map in FigJam made with QA, showing the 4 finding types",
              src: "/img/pantallas/remesas/mapa-flujos.webp",
              alt: "Flow map in FigJam made with QA marking the 4 finding types: visual inconsistency, confusing text, duplicate function and scrambled information.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "5 screens, AS-IS → TO-BE",
            intro: "With that, I redesigned 5 critical screens in the flow (HU-02 through HU-06), each validated against Nielsen's and Gestalt's heuristics.",
            screens: {
              label: "Redesigned screens",
              items: [
                {
                  name: "Privacy Notice",
                  asIs: "Legal content competed visually with operational information in a small modal.",
                  toBe: [
                    "Full screen.",
                    "A step indicator (1 of 4) that gives context on where you are in the process.",
                  ],
                  heuristics: ["Visibility of system status", "Minimalism and visual hierarchy"],
                  image: {
                    label: "Privacy Notice: before and after",
                    src: "/img/pantallas/remesas/pantalla-1-aviso-privacidad.webp",
                    alt: "Before-and-after comparison of the Privacy Notice screen.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Requirements Validation",
                  asIs: "Modal over the sales screen, competing with promotional elements; high data-omission rate.",
                  toBe: [
                    "Full-screen checklist.",
                    "Explicit warning (\"Don't release the withdrawal if the details don't match. It could be fraud!\").",
                  ],
                  heuristics: ["Error prevention", "Recognition over recall"],
                  image: {
                    label: "Requirements Validation: before and after",
                    src: "/img/pantallas/remesas/pantalla-2-validacion-requisitos.webp",
                    alt: "Before-and-after comparison of the Requirements Validation screen.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Shipment Details",
                  asIs: "Amount and recipient diluted among multiple fields with no hierarchy.",
                  toBe: [
                    "Amount to deliver and recipient's name given greater visual weight.",
                    "Action buttons controlled by validation.",
                  ],
                  heuristics: ["Visual hierarchy and focus on critical information", "Error prevention"],
                  image: {
                    label: "Shipment Details: before and after",
                    src: "/img/pantallas/remesas/pantalla-3-datos-envio.webp",
                    alt: "Before-and-after comparison of the Shipment Details screen.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Recipient Details",
                  asIs: "Fields grouped with no segmentation, high cognitive load.",
                  toBeIntro: "Information organized into 4 clear blocks:",
                  toBe: [
                    "Personal details.",
                    "Address.",
                    "ID.",
                    "Service details.",
                  ],
                  heuristics: ["Grouping and visual hierarchy (Gestalt)", "Recognition over recall"],
                  image: {
                    label: "Recipient Details: before and after",
                    src: "/img/pantallas/remesas/pantalla-4-datos-beneficiario.webp",
                    alt: "Before-and-after comparison of the Recipient Details screen.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
                {
                  name: "Successful Transaction",
                  asIs: "Generic confirmation, no guidance on the next step.",
                  toBe: [
                    "Modal with a direct action message (\"Hand the cash and the receipt to the customer\").",
                    "Explicit confirmation that the receipt printed.",
                  ],
                  heuristics: ["Visibility of system status", "Explicit action guidance"],
                  image: {
                    label: "Successful Transaction: before and after",
                    src: "/img/pantallas/remesas/pantalla-5-transaccion-exitosa.webp",
                    alt: "Before-and-after comparison of the Successful Transaction screen.",
                    ratio: "4 / 5",
                    size: "864 × 1080",
                  },
                },
              ],
            },
          },
          {
            title: "Modal System",
            blocks: [
              {
                label: "What I did",
                text: "Beyond the 5 screens, I found that the system's modals and messages were inconsistent in tone, hierarchy, and behavior between XPOS and Delphi — two different technologies coexisting in the same flow. OXXO already had a defined graphic standard for XPOS, shared as a PDF; my job was to adapt that standard to Delphi, not to create one from scratch. I sat down with the developers to identify which Delphi theme was the best fit for reproducing the same structure that already existed at the point of sale (header, main message, visual support, actions), including resolving the color constraint (Delphi only supports VCL/BGR format). The adapted standard covers 6 types: loading and processing, validation and confirmation, warning and error, cancellation, provider informational messages (Western Union), and device interaction (OCR, Smart Cash Drawer).",
              },
              {
                label: "How I validated it",
                text: "I simplified the final confirmation modal — it had three buttons (Yes, No, Cancel); I removed \"Cancel\" as a duplicate action, leaving a clear binary decision to reduce the cashier's load at that moment.",
              },
            ],
            media: {
              label: "Modal system table: types and current vs. new screen",
              src: "/img/pantallas/remesas/sistema-modales.webp",
              alt: "Modal system table with its 6 types and an example of the current screen next to the new one.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
        ],
      },
      {
        kind: "decision",
        label: "Decision record",
        items: [
          { term: "Root cause", text: "Alert messages mistaken for error messages; cluttered screens; no direct channel to cashiers." },
          { term: "Discarded alternative", text: "A second flow proposal with an extra step, clearer but with a higher development cost." },
          {
            term: "Accepted trade-off",
            text: "Visual polish and extra clarity were sacrificed in exchange for guaranteed compatibility with Delphi's VCL libraries (BGR color).",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "The Result",
        items: [
          { title: "Positive qualitative validation", text: "In controlled pilot-store tests at OXXO, observed remotely by video call." },
          {
            title: "Documented collaborative process",
            text: "The flows were shared with operations staff for direct feedback from real-world context, and the resulting adjustments refined the solutions before closing.",
          },
          {
            title: "No citable impact figure",
            text: "The team, in general, never had access to specific metrics at the national level — regardless of my leaving the project.",
          },
          {
            title: "Formal closing deliverable",
            text: "A 32-page document with AS-IS/TO-BE, applied heuristics, and the standardized modal system, delivered to Grupo Ti México.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "What I Learned",
        lead: "When there's no direct channel to the real user, you have to build your own.",
        paragraphs: [
          "Doing my own field research as a customer (Mystery Shopper) — not just trusting what the Product Owner reported — confirmed pain points that were already known and revealed others that fell outside this project's scope.",
          "The second lesson was about scope: an isolated modal is never an isolated problem — by standardizing system messages across two different technologies, I understood that a flow's consistency lives in the screens as much as in everything around them.",
        ],
      },
    ],
  },

  autocobro: {
    slug: "autocobro",
    title: "Self-Checkout Redesign: a more attractive, consistent Look & Feel",
    eyebrow: "New Graphic Guidelines · Self-Checkout · OXXO / Grupo Ti México",
    description:
      "Redesign of the Look & Feel and UI of OXXO's self-checkout: a tokenized UI Kit, vertical and horizontal formats, 6 audio alerts, and a modal validated with 39 usability tests on Maze. In production since August 2025.",
    cardRole: "Led the Look & Feel and UI design, co-developed the UI Kit",
    evidence: "39 usability tests",
    tags: [{ label: "Design System" }, { label: "Usability testing", sage: true }],
    facts: [
      { label: "Company", value: "Grupo Ti México (OXXO client)" },
      { label: "Role", value: "Led the Look & Feel and UI design, co-developed the UI Kit" },
      { label: "Period", value: "My main project at GTIM, continuously from February 2023 to November 2025" },
      {
        label: "In production",
        value: "Since before I joined; the new Look & Feel shipped in August 2025 (release 298.0)",
      },
    ],
    cover: {
      label: "Self-Checkout case cover",
      src: "/assets/img/projects/autocobro/cover.webp",
      alt: "Screens of the new Look & Feel of OXXO's self-checkout in vertical and horizontal format.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/autocobro.jpg" },
    sections: [
      {
        id: reto,
        title: "The Challenge",
        blocks: [
          {
            type: "p",
            text: "OXXO runs self-checkout systems in select stores, focused on tourist locations and strategic sites. After MVP1, I co-developed a UI Kit for the versions that followed, which gave us design consistency and established guidelines — that foundation was exactly what made adjusting the new Look & Feel easier: with tokens and variables already defined in Figma, updating the new version was much faster. The backlog for that new version had been accumulating needs over time, and the central challenge was redesigning the entire system without breaking operations. During that redesign, several areas for improvement came up; one of them was the \"Purchase Summary\" modal, which showed the quantity and amount of the **previous** purchase (meant to help the attendant spot potential theft), but the next customer in line had no context for why that information was showing and didn't know how to close it — exactly the kind of confusion that turns into longer lines and more staff intervention, the opposite of what self-checkout is meant to achieve.",
          },
        ],
      },
      {
        id: "restricciones",
        title: "Constraints",
        blocks: [
          {
            type: "list",
            items: [
              "Hard deadline: the next release was shipping on August 8, 2025 — missing it meant waiting almost a month for the next one.",
              "Every screen from previous versions (restricted sales, Fast Food, bill payment) had to be carried into the new version and adapted to two formats, vertical and horizontal, with different resolutions.",
              "Parallel migration from horizontal format (original) to vertical (new hardware) — without changing the existing flow logic.",
              "Add sound alerts with no budget for third-party voiceover talent.",
            ],
          },
        ],
      },
      {
        id: "mi-rol",
        title: "My Role",
        blocks: [
          {
            type: "p",
            text: "Self-Checkout was my main project from the moment I joined GTIM in February 2023, though not the only one. The team worked under Scrum: each sprint had different stories depending on what needed to be implemented, and that's how each new implementation came to be called an \"MVP\" — self-checkout was already in production when I arrived. I took part in the following MVPs, including the one that added the loyalty program, the Fast Food menu, and bill payment, before reaching MVP4 + MVP4.1: the new Look & Feel, in August 2025, which is the focus of this case. I was responsible for Self-Checkout design continuously through November 2025, with other point-of-sale projects running in parallel. On MVP4 I led the project's design with three developers executing; my colleague Sofi supported on specific tasks when she had bandwidth — we ran the Maze usability tests together. I co-developed the UI Kit with tokenized variables for color, typography, and spacing, plus graphic assets like iconography and banners.",
          },
        ],
      },
      {
        id: resolvi,
        title: "How I Solved It",
        blocks: [
          {
            type: "p",
            text: "We worked in a waterfall model over the project's 6-month ideation and maturation period, based on OXXO's backlog of needs: we designed, validated with the PO, and sent it to development guided by each sprint's stories. At the end, functional testing with QA and pilot tests in specific stores — that's where we found the \"Purchase Summary\" modal problem I describe below.",
          },
          { type: "h3", text: "1. Ideation" },
          {
            type: "p",
            text: "**Benchmark — What I did:** Throughout this project, competitive benchmarking was a tool I used repeatedly, not just for one specific decision: I reviewed the self-checkout systems at Walmart, Soriana, and Sam's Club to identify patterns and the position of key elements, like the pay button — in all three, bottom right, the biggest and most visible one in the set — so as not to redesign from scratch something the market had already solved.",
          },
          {
            type: "p",
            text: "**How I validated it:** When the PO questioned why the pay button went bottom right (in e-commerce web it usually goes at the top), I backed the decision with the benchmark and Jakob's Law: people already carry a mental model from other physical self-checkout machines, and designing against that model increases error, not reduces it. The button stayed where it was.",
          },
          {
            type: "p",
            text: "**Flow Mapping — What I did:** Before moving to design, I put together a presentation for the PO with a full analysis of the current flow: which screens would be affected by the new vertical version, what technical limitations existed, and how each point could be resolved. That's also where we identified at which points in the flow the new visual and audio alerts would appear, aiming to protect customer privacy while still keeping the attendant (cashier) informed of what was happening at all times.",
          },
          {
            type: "media",
            items: [
              {
                label: "Presentation deck for the PO: flow analysis, limitations, and screens affected by the vertical version",
                src: "/assets/img/projects/autocobro/presentacion-po.webp",
                alt: "Slide from the presentation for the Product Owner with the analysis of the current flow, the technical limitations and the screens affected by the vertical version.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          { type: "h3", text: "2. Design" },
          {
            type: "p",
            text: "**General — What I did:** I analyzed the proposal OXXO's team already had and looked for visual references of the brand identity — all I had was the brand book: OXXO's colors and general guidelines, nothing more specific. Starting from those references, I put together a vision board and presented two graphic-guideline proposals: a simpler one that migrated what already existed with a 2D perspective, and another in a 3D style, which was the one chosen because the brand's graphic references pointed toward evoking a friendly perception and connecting with the customer. I built a color palette for the iconography, with variants for primary and secondary colors, etc. Graphic materials were built on a grid for the illustrations; existing icons were kept, and I designed the new ones that were needed.",
          },
          {
            type: "media",
            items: [
              {
                label: "New UI Kit / Look & Feel: illustrations, palette, and components",
                src: "/assets/img/projects/autocobro/ui-kit.webp",
                alt: "UI Kit of the new self-checkout Look & Feel: 3D-style illustrations, color palette and components.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          {
            type: "p",
            text: "**Audio Alerts — What I did:** I created the spoken-message alerts myself in Adobe Audition (to avoid using third-party voices without rights) and downloaded the confirmation and error alerts from a sound library. 6 audio alerts were integrated into production.",
          },
          {
            type: "p",
            text: "**Alert GIFs — What I did:** I also designed animated GIFs for alerts that needed to grab the attendant's attention immediately — like \"Help\" and the validation of age-restricted product sales — to make self-checkout more eye-catching right at those critical points in the flow.",
          },
          {
            type: "media",
            items: [
              {
                label: "Animated alert: Help / age-restricted sale validation",
                src: "/assets/img/projects/autocobro/alertas.gif",
                alt: "Animated self-checkout alert asking for the attendant's help to validate the sale of an age-restricted product.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          { type: "h3", text: "3. Cross-Team Coordination" },
          {
            type: "p",
            text: "**What I did:** I documented the entire handoff in a master spreadsheet with before/after for each screen and links to Figma — it became the single source of truth so development and QA didn't have to ask me one by one — and I shared the specs via Figma Dev Mode with the three developers.",
          },
          {
            type: "media",
            items: [
              {
                label: "Master handoff spreadsheet: before/after by screen and Figma links",
                src: "/assets/img/projects/autocobro/excel-maestro.webp",
                alt: "Master handoff spreadsheet with the before and after of each screen and the links to Figma.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          { type: "h3", text: "4. The \"Purchase Summary\" Modal" },
          {
            type: "p",
            text: "**Context:** When we ran the pilot tests, we found that people were waiting a long time for the modal to close on its own: they'd tap the screen and nothing happened. This created lines and long wait times.",
          },
          {
            type: "p",
            text: "**What I did:** Together with Sofi, we ran 39 remote usability tests on Maze, over 2 days, to validate which of 3 variants communicated best that you needed to tap or scan to continue. I proposed the variant with an **X** to close the modal, a pattern people recognize without reading.",
          },
          {
            type: "stats",
            items: [
              { value: "39", label: "remote usability tests on Maze" },
              { value: "2", label: "days to test and present" },
              { value: "3", label: "“Purchase Summary” variants" },
            ],
          },
          {
            type: "p",
            text: "**Validation — Usability Test:** It won, but not without iteration — heat maps showed that 7 out of 13 users tapped the total and the item count thinking they were buttons. I removed the yellow outline those elements shared with the action buttons, and together with development, we agreed the entire modal would function as a close zone.",
          },
          {
            type: "media",
            items: [
              {
                label: "The 3 \"Purchase Summary\" variants tested on Maze",
                src: "/assets/img/projects/autocobro/variantes-maze.webp",
                alt: "The three variants of the “Purchase Summary” screen tested on Maze, side by side.",
                ratio: "4 / 3",
                size: "840 × 630 px",
              },
              {
                label: "The same design in vertical and horizontal format",
                src: "/assets/img/projects/autocobro/vertical-horizontal.webp",
                alt: "Side-by-side comparison of the same design in vertical and horizontal screen format.",
                ratio: "4 / 3",
                size: "840 × 630 px",
              },
            ],
          },
        ],
      },
      {
        id: "una-decision",
        title: "A Decision That Didn't Go My Way",
        blocks: [
          {
            type: "p",
            text: "One modal asked the customer to make two decisions at once: whether they had a Spin loyalty card and how to identify themselves (physical card or phone). I wanted to split them into two steps to lower the cognitive load — unlike the cashier, the self-checkout customer has no one there to give them context in the moment. The PO prioritized fewer clicks, an internal OXXO criterion, and the decision stayed as a single step.",
          },
          {
            type: "p",
            text: "**What I changed instead:** since the step wasn't split, I improved what I could control — visual hierarchy, proximity between the two option groups, and descriptive icons so each decision read as a distinct block, not as one long question.",
          },
          {
            type: "p",
            text: "**If I did it again:** I'd come in with data, not just the cognitive-load argument. A quick test comparing both versions (one step vs. two) would have given the PO something more concrete to weigh against \"fewer clicks,\" instead of leaving it as one criterion's preference against another's.",
          },
        ],
      },
      {
        id: resultado,
        title: "The Result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "14 s", label: "with the X, vs. an average of 17 s for the other variants" },
              { value: "6", label: "audio alerts in production" },
            ],
          },
          {
            type: "list",
            items: [
              "**Direct validation in the pilot store:** users no longer tapped outside the modal or mistook the price area for buttons.",
              "**6 audio alerts in production**, with original scripting to avoid third-party voice rights.",
              "**Comprehension tied across the 3 variants tested;** the X option wasn't the easiest to understand, but it was the fastest to execute (14s vs. an average of 17s for the others) — the PO prioritized that speed to reduce checkout lines.",
              "**OXXO adopted the master UI Kit** as the foundation for its new visual guidelines, and the project shipped on the deadline.",
            ],
          },
        ],
      },
      {
        id: aprendi,
        title: "What I Learned",
        blocks: [
          {
            type: "p",
            text: "**A pattern isn't just visual — sometimes you have to earn it with data, not with the right argument.** The clearest lesson from the project was how important it is to be very explicit in usability test instructions, so as not to introduce bias into the results. The second, more honest lesson comes from the Spin card modal: when my cognitive-load argument wasn't enough against the PO's criterion, I understood that specific evidence outweighs a general reason — the same logic I later used, successfully, to defend the pay button's position with the Walmart, Soriana, and Sam's benchmark.",
          },
        ],
      },
    ],
  },

  "buen-fin": {
    slug: "buen-fin",
    title: "+3,905% in revenue with a categorized landing page",
    eyebrow: "Buen Fin 2019 · Best Buy Mexico",
    description:
      "Design and development of Best Buy Mexico's Buen Fin landing page: +3,905% in revenue in 2019 and +60% in 2020, splitting each category into its own landing page with complementary products.",
    cardRole: "Web Designer and Developer",
    evidence: "+3,905% revenue",
    tags: [{ label: "E-commerce" }, { label: "Design + code" }],
    facts: [
      { label: "Company", value: "Best Buy Mexico (the Mexican subsidiary, no longer operating)" },
      { label: "Role", value: "Web Designer and Developer — own design and development" },
      { label: "In charge", value: "Of the landing page in 2019 and 2020" },
    ],
    cover: {
      label: "Buen Fin case cover",
      src: "/assets/img/projects/buen-fin/cover.webp",
      alt: "Best Buy Mexico's Buen Fin 2019 landing page with the best-deals carousel.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/buen-fin.jpg" },
    sections: [
      {
        id: reto,
        title: "The Challenge",
        blocks: [
          {
            type: "p",
            text: "Buen Fin is Mexico's biggest e-commerce campaign of the year — the equivalent of Black Friday, but spanning several days. Any decision on the landing page has an impact amplified by the season's traffic volume. Before 2018, the campaign's URL changed every year, which made it impossible to measure or compare historical performance from one edition to the next.",
          },
        ],
      },
      {
        id: "restricciones",
        title: "Constraints",
        blocks: [
          {
            type: "list",
            items: [
              "No fixed URL and no historical measurement before 2018 — there was nothing to compare performance against.",
              "No mentor or UX title yet — I took on Buen Fin alone, drawing on the methodology I was exploring on my own, through meetups and information online.",
              "Two distinct user profiles to serve on the same landing page: people who already knew what product they wanted, and people who were just looking to take advantage of deals.",
              "Built it myself: wireframes → art in Photoshop → prototype in Adobe XD → code (HTML/CSS/JS) on Best Buy's own CMS, reusing already-approved widgets to avoid vulnerabilities.",
            ],
          },
        ],
      },
      {
        id: "mi-rol",
        title: "My Role",
        blocks: [
          {
            type: "p",
            text: "**2018:** alongside my manager, I helped permanently fix the campaign's URL and implement GTM and SEO, so results could be measured going forward.",
          },
          {
            type: "p",
            text: "**2019 onward:** when my manager left, I was the one who knew the platform best, and the replacement had only just arrived — since I had already pulled off Hot Sale, I was trusted to take Buen Fin on fully: design, prototyping, and development.",
          },
        ],
      },
      {
        id: resolvi,
        title: "How I Solved It",
        blocks: [
          { type: "h3", text: "1. Buen Fin 2019" },
          {
            type: "p",
            text: "**What I did:** I built the landing page for both user profiles at once: at the top, a carousel of the best deals for people just looking to take advantage of discounts, rotated daily as inventory ran out; below, categorization by product type for people who already knew what they wanted to buy. I also implemented the early \"best fin\" campaign, defined by Marketing.",
          },
          {
            type: "p",
            text: "**How I validated it:** Together with Marketing, we identified the two profiles before designing, and the carousel was adjusted live based on real available inventory each day of the campaign.",
          },
          {
            type: "media",
            items: [
              {
                label: "Buen Fin 2019 landing page: full view with the top carousel and the product categorization",
                src: "/assets/img/projects/buen-fin/landing-2019.webp",
                alt: "Best Buy Mexico's Buen Fin 2019 landing page: best-deals carousel at the top and categorization by product type below.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          { type: "h3", text: "2. Buen Fin 2020" },
          {
            type: "p",
            text: "**What I did:** The landing page with the deals only lived for as long as the campaign ran — that's where the Hotjar analysis for that period came from. The rest of the year, the promotions were turned off and only SEO kept the page alive, usually with a message thanking customers for the previous year's great results and teasing new deals to come. With a full year of real behavioral data in Hotjar, I saw that the carousel was the first thing people clicked on, but the complementary deals (higher-margin for the business) were getting lost for people who already knew what they wanted to buy. I split each category into its own child landing page (e.g. bestbuy-tvs), placed the complementary (attach) products directly within those category promotions, and added an urgency timer.",
          },
          {
            type: "media",
            items: [
              {
                label: "Buen Fin 2020 landing page: full view",
                src: "/assets/img/projects/buen-fin/landing-2020.webp",
                alt: "Best Buy Mexico's Buen Fin 2020 landing page with categories split into child landing pages and the urgency timer.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
        ],
      },
      {
        id: resultado,
        title: "The Result",
        blocks: [
          {
            type: "stats",
            caption: "2019 vs. 2018",
            items: [
              { value: "+3,905%", label: "in revenue" },
              { value: "+98%", label: "in organic traffic" },
            ],
          },
          {
            type: "stats",
            caption: "2020 vs. 2019",
            items: [
              { value: "+60%", label: "in revenue" },
              { value: "+150%", label: "in sessions" },
            ],
          },
          {
            type: "list",
            items: [
              "**2019:** +3,905% in revenue and +98% in organic traffic versus the prior year. That organic traffic accounted for roughly 3.1% of the landing page's total revenue.",
              "**2020:** +60% in revenue and +150% in sessions versus 2019, attributed to splitting the landings by category and the strategy of placing complementary products within the promotions.",
            ],
          },
          {
            type: "note",
            text: "These are results from two different years, each measured against the immediately prior year — they don't add up together.",
          },
          {
            type: "list",
            items: ["I coordinated operationally with the Best Buy USA team on URL and SEO matters."],
          },
        ],
      },
      {
        id: aprendi,
        title: "What I Learned",
        blocks: [
          {
            type: "p",
            text: "**Sustaining a result and growing it is different from having one lucky break.** 2019 was my first campaign completely on my own — sleepless nights, but very satisfying to see the result. What I value most in hindsight isn't just that first result, but what came after: in 2020, instead of repeating the formula that had already worked, I used real behavioral data to question it and evolve it. Funny enough, it was at Best Buy where I met Sofi — the same colleague who, years later, would validate the Self-Checkout usability tests with me at GTIM.",
          },
        ],
      },
    ],
  },

  "tienda-novartis": {
    slug: "tienda-novartis",
    title: "From a visually inconsistent site to an experience that communicates what the customer needs to know",
    eyebrow: "Novartis Store · Novartis",
    description:
      "Continuous diagnosis of the Novartis Store: a UI Kit that unified the site's visual identity with Novartis's own, and clear communication of the billing process that reduced Call Center complaints.",
    cardRole: "Web and UX Expert, Digital Hub",
    evidence: "UI Kit implemented",
    tags: [{ label: "UX diagnosis" }, { label: "Healthcare", sage: true }],
    facts: [
      { label: "Company", value: "Novartis (Novartis Store, medication e-commerce)" },
      { label: "Role", value: "Web and UX Expert, Digital Hub, Digital Transformation team" },
      { label: "Period", value: "Continuous responsibility throughout my time there, 2021–2022" },
    ],
    cover: {
      label: "Novartis Store case cover",
      src: "/assets/img/projects/tienda-novartis/cover.webp",
      alt: "The Novartis Store site with medications organized by specialty.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/tienda-novartis.jpg" },
    sections: [
      {
        id: reto,
        title: "The Challenge",
        blocks: [
          {
            type: "p",
            text: "The Novartis Store cuts out intermediaries in buying medication — much of it expensive and covered by insurers who require the invoice for reimbursement paperwork. There, both the site's visual clarity and how it communicates the billing process are critical pieces for customer trust. I was responsible for the quality of that experience throughout my entire time at Novartis, with two real diagnoses at different moments: early on, a site with visual inconsistency (colors, typography, buttons, contrast); later, a billing process that was never communicated to the customer and had become one of the Call Center's most frequent complaints.",
          },
        ],
      },
      {
        id: "restricciones",
        title: "Constraints",
        blocks: [
          {
            type: "list",
            items: [
              "The site was managed by a third party (first Farmalisto, later BNN for art) — I diagnosed and directed, I didn't execute the code or final art directly.",
              "Every change had to comply with COFEPRIS regulation — for example, categorizing medications by specialty had to avoid suggesting self-medication.",
              "Invoice issuance depended on a fixed technical process (it could only be issued 24 hours after delivery, per return policy) that couldn't be changed — the solution had to be about communication, not process.",
              "Parallel workload: at the same time I was responsible for Medforum and the social media landing pages for therapeutic areas, which eventually led me to delegate execution of the store's improvements.",
            ],
          },
        ],
      },
      {
        id: "mi-rol",
        title: "My Role",
        blocks: [
          {
            type: "p",
            text: "I was Web and UX Expert, Digital Hub, within Novartis's Digital Transformation team, reporting to the Digital and E-Commerce Manager. Responsible for ensuring the quality of the Novartis Store experience throughout my entire time there (2021–2022), doing continuous diagnosis and directing the external agencies that executed. As my workload grew, I proposed to my manager that I delegate execution of the store's improvements and stay in coordination and oversight — following up by email on every change, with its current status and the expected one.",
          },
        ],
      },
      {
        id: resolvi,
        title: "How I Solved It",
        blocks: [
          { type: "h3", text: "1. Visual Diagnosis and Design System (early 2021)" },
          {
            type: "p",
            text: "**What I did:** When I started at Novartis, I mapped the site's 10 content URLs (loyalty program, privacy notice, terms and conditions, product page, registration, and checkout) in a spreadsheet with screenshots and comments per page, drawing on heuristics and accessibility rules — and I also made a real purchase myself as a customer to review visual consistency, accessibility, and SEO from start to finish.",
          },
          {
            type: "media",
            items: [
              {
                label: "Diagnosis spreadsheet “Site Improvements Part 1”: screenshots and findings by URL",
                src: "/assets/img/projects/tienda-novartis/mejoras-parte-1.webp",
                alt: "Diagnosis spreadsheet “Site Improvements Part 1” with screenshots and findings for each URL of the site.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          {
            type: "p",
            text: "**How I validated it:** I presented the diagnosis first to my manager, who backed me in presenting it directly to Farmalisto so they could implement the improvements. Among the findings: an off-brand color palette, buttons built with images instead of CSS classes, four typefaces coexisting on the site (Montserrat, Arial, Open Sans) instead of the institutionally defined one (Averta), inconsistent use of orange text to highlight content, product descriptions visually competing with the title, and overlapping text on mobile. I prioritized what was blocking the checkout flow on desktop and mobile — in particular, the lack of contrast on price and cart, something especially critical on a site that sold ophthalmic medications — and left minor improvements, like the product descriptions, for later. In my real purchase, I also found a terminology inconsistency: \"transporte\" instead of \"envío\" (\"shipping\"), the word Mexican users connect with more.",
          },
          {
            type: "media",
            items: [
              {
                label: "Site before and after: palette, typography, buttons, and price and cart contrast",
                src: "/assets/img/projects/tienda-novartis/antes-despues.webp",
                alt: "Before and after screenshots of the site showing the findings: color palette, typography, buttons and contrast on the price and the cart.",
                ratio: "16 / 9",
                size: "1720 × 968 px",
              },
            ],
          },
          {
            type: "p",
            text: "**What I did (UI Kit):** With these findings, I built a UI Kit, first in Adobe XD pulling down Novartis's identity tokens, and migrated it to Figma once Farmalisto told me they didn't use Adobe XD, to make implementation easier for them. I worked closely with the compliance team so proposals like categorizing medications by specialty complied with COFEPRIS without suggesting self-medication.",
          },
          { type: "h3", text: "2. Diagnosis of Uncommunicated Billing" },
          {
            type: "p",
            text: "**What I did:** The monthly Call Center call review —a recurring practice, not a one-off finding— showed that billing was a recurring complaint. I mapped the checkout flow as it stood (AS IS) with step-by-step screenshots and found that at no point in the process was it communicated that the invoice would arrive after delivery. I asked Farmalisto directly, who explained the actual technical process to me: the invoice could only be issued up to 24 hours after delivery, per return policy — but that logic was never communicated to the customer.",
          },
          {
            type: "p",
            text: "**How I solved it:** I took the finding, with my manager, to Farmalisto to have it communicated in the confirmation email and added to the Help section, which already existed on the site. I worked hand-in-hand with the team's content person to write those texts — I identified the need and directed the implementation with the agency; we wrote the copy together.",
          },
        ],
      },
      {
        id: "los-limites",
        title: "The Limits of Directing Without Executing",
        blocks: [
          {
            type: "p",
            text: "As my management workload grew, I proposed that the agency (by then BNN) do a deeper UX/UI analysis for a full redesign of the checkout flow. I coordinated the start of that work, but I didn't see it through to completion — I can't say I designed it, I only laid the first stone, because time passed before the results came in and I was no longer there to see it finished.",
          },
        ],
      },
      {
        id: resultado,
        title: "The Result",
        blocks: [
          {
            type: "list",
            items: [
              "**Farmalisto implemented the full UI Kit**, which unified the site's visual identity with Novartis's own and served as the foundation for the later look & feel refresh.",
              "**Billing complaints gradually dropped** from being among the Call Center's top complaints to mid-tier positions, per the monthly call reviews — and the Call Center started resolving those inquiries by redirecting customers to the Help section.",
              "**Today the site organizes medications by specialty** — a categorization built jointly with BNN's research, which I only followed up on, though the initial thread of aligning it with compliance was mine.",
            ],
          },
        ],
      },
      {
        id: aprendi,
        title: "What I Learned",
        blocks: [
          {
            type: "p",
            text: "**Before proposing a solution, I validate the problem firsthand.** In Remittances it was as an in-store customer; here, it was making a real purchase myself on the Novartis Store to find contrast and terminology failures that a report or a screen review wouldn't necessarily have surfaced — it's an instinct I recognize as my own and a constant one: not settling for what third parties report if I can validate it myself. The more honest lesson is about the limits of directing without executing: when my management workload grew and the account moved to BNN for the deeper redesign, my real contribution was diagnosing and setting that work in motion — not designing it or seeing it finished, and I acknowledge that without trying to claim the final result as my own.",
          },
        ],
      },
    ],
  },
};
