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
      alt: "Video: a monitor shows the redesigned Remittance Withdrawal flow in OXXO's point of sale, starting with the privacy notice and its step indicator.",
      ratio: "16 / 9",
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
              label: "Receipt for the real remittance I collected at OXXO (Mystery Shopper)",
              src: "/img/pantallas/remesas/mystery-shopper.webp",
              alt: "Receipt for the real remittance I collected at an OXXO store during the Mystery Shopper session, with the folio number, payment location and total to receive highlighted.",
              ratio: "4 / 5",
              size: "576 × 1024 px",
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
              label: "Flow map in FigJam made with QA",
              src: "/img/pantallas/remesas/mapa-flujos.webp",
              alt: "Flow map in FigJam made with QA: the screens for each Remittance Withdrawal scenario laid out in rows, split between XPOS and Delphi.",
              ratio: "1720 / 899",
              size: "1720 × 899 px",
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
                    alt: "Before: the privacy notice appears in a small scrolling modal on top of the sales screen and its ads. After: the notice fills the whole screen, with a “Step 1 of 4” indicator at the top and Cancel and Accept buttons at the bottom.",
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
                    alt: "Before: a small window asks whether the customer has the required information, with Yes and No buttons, on top of the sales screen and its ads. After: a full-screen checklist with “Step 2 of 4”, the three requirements checked, a possible-fraud warning, and Cancel and Continue buttons.",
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
                    alt: "Before: a Western Union window with gray fields all of equal weight, a small amount, and the Look up, Cancel, and Continue buttons at the same level. After: a full screen with “Step 3 of 4” in three blocks: transfer lookup, recipient details with the name and payout amount highlighted, and ID verification with a guide image; Cancel and Continue buttons.",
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
                    alt: "Before: a long Western Union form in a window, with yellow sections and many small fields. After: a full screen with “Step 4 of 4” in four ordered blocks (recipient details, address, ID, and additional information), with green checks on validated fields and Cancel and Continue buttons.",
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
                    alt: "Before: a plain-text “Successful transaction” window with identical Yes and No buttons next to the ads. After: a centered message with a success icon, the instruction “Hand the cash and the receipt to the customer,” and a red No button and a green Yes button.",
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
              label: "Confirmation modal: previous vs. new screen",
              src: "/img/pantallas/remesas/sistema-modales.webp",
              alt: "Confirmation modal before and after: the previous screen asks \"Are the details correct?\" with three buttons (Yes, No, Cancel); the new one, \"Verify the details\", has only two (No and Yes).",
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
    shortName: "Self-Checkout",
    title: "Self-Checkout Redesign: a more attractive, consistent Look & Feel",
    eyebrow: "New Graphic Guidelines · Self-Checkout · OXXO / Grupo Ti México",
    description:
      "Redesign of the Look & Feel and UI of OXXO's self-checkout: a tokenized UI Kit, vertical and horizontal formats, 6 audio alerts, and a modal validated with 39 usability tests on Maze. In production since August 2025.",
    cardRole: "Led the Look & Feel and UI design, co-developed the UI Kit",
    evidence: "39 usability tests",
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
      src: "/img/pantallas/autocobro/cover.webp",
      alt: "Video: two OXXO self-checkout screens with the new Look & Feel, one horizontal and one vertical, showing the cart, the total, and the payment buttons.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/autocobro.jpg" },
    brief: {
      quote: { text: "The central challenge was redesigning the entire system without breaking operations." },
      stats: {
        variant: "resultado",
        items: [
          { value: "39", label: "Usability tests" },
          { value: "14 s", label: "Vs. 17 s for the others" },
          { value: "6", label: "Audio alerts" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "The Challenge",
        paragraphs: [
          "OXXO runs self-checkout systems in select stores, focused on tourist locations and strategic sites. After MVP1, I co-developed a UI Kit for the versions that followed, which gave us design consistency and established guidelines — that foundation was exactly what made adjusting the new Look & Feel easier: with tokens and variables already defined in Figma, updating the new version was much faster.",
          "The backlog for that new version had been accumulating needs over time, and the central challenge was redesigning the entire system without breaking operations.",
        ],
        callout: {
          label: "An example: the \"Purchase Summary\" modal",
          text: "During that redesign, several areas for improvement came up; one of them was the \"Purchase Summary\" modal, which showed the quantity and amount of the **previous** purchase (meant to help the attendant spot potential theft), but the next customer in line had no context for why that information was showing and didn't know how to close it — exactly the kind of confusion that turns into longer lines and more staff intervention, the opposite of what self-checkout is meant to achieve.",
        },
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Constraints",
        items: [
          "Hard deadline: the next release was shipping on August 8, 2025 — missing it meant waiting almost a month for the next one.",
          "Every screen from previous versions (restricted sales, Fast Food, bill payment) had to be carried into the new version and adapted to two formats, vertical and horizontal, with different resolutions.",
          "Parallel migration from horizontal format (original) to vertical (new hardware) — without changing the existing flow logic.",
          "Add sound alerts with no budget for third-party voiceover talent.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "My Role",
        tags: ["Design direction", "UI design", "Tokenized UI Kit", "Usability testing"],
        paragraphs: [
          "Self-Checkout was my main project from the moment I joined GTIM in February 2023, though not the only one. The team worked under Scrum: each sprint had different stories depending on what needed to be implemented, and that's how each new implementation came to be called an \"MVP\" — self-checkout was already in production when I arrived. I took part in the following MVPs, including the one that added the loyalty program, the Fast Food menu, and bill payment, before reaching MVP4 + MVP4.1: the new Look & Feel, in August 2025, which is the focus of this case. I was responsible for Self-Checkout design continuously through November 2025, with other point-of-sale projects running in parallel.",
          "On MVP4 I led the project's design with three developers executing; my colleague Sofi supported on specific tasks when she had bandwidth — we ran the Maze usability tests together. I co-developed the UI Kit with tokenized variables for color, typography, and spacing, plus graphic assets like iconography and banners.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "How I Solved It",
        intro:
          "We worked in a waterfall model over the project's 6-month ideation and maturation period, based on OXXO's backlog of needs: we designed, validated with the PO, and sent it to development guided by each sprint's stories. At the end, functional testing with QA and pilot tests in specific stores — that's where we found the \"Purchase Summary\" modal problem I describe below.",
        steps: [
          {
            title: "Competitive benchmark",
            blocks: [
              {
                label: "What I did",
                text: "Throughout this project, competitive benchmarking was a tool I used repeatedly, not just for one specific decision: I reviewed the self-checkout systems at Aurrera, Soriana and Walmart to identify patterns and the position of key elements, like the pay button — in all three, bottom right, the biggest and most visible one in the set — so as not to redesign from scratch something the market had already solved.",
              },
              {
                label: "How I validated it",
                text: "When the PO questioned why the pay button went bottom right (in e-commerce web it usually goes at the top), I backed the decision with the benchmark and Jakob's Law: people already carry a mental model from other physical self-checkout machines, and designing against that model increases error, not reduces it. The button stayed where it was.",
              },
            ],
            media: {
              label: "Benchmark: Aurrera, Soriana and Walmart self-checkouts",
              src: "/img/pantallas/autocobro/benchmark.webp",
              alt: "Benchmark of the Aurrera, Soriana and Walmart self-checkouts: in all three, the pay button sits at the bottom right and is the largest.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Flow mapping",
            blocks: [
              {
                label: "What I did",
                text: "Before moving to design, I put together a presentation for the PO with a full analysis of the current flow: which screens would be affected by the new vertical version, what technical limitations existed, and how each point could be resolved. That's also where we identified at which points in the flow the new visual and audio alerts would appear, aiming to protect customer privacy while still keeping the attendant (cashier) informed of what was happening at all times.",
              },
            ],
            media: {
              label: "Presentation deck for the PO: flow analysis, limitations, and screens affected by the vertical version",
              src: "/img/pantallas/autocobro/presentacion-po.webp",
              alt: "Slide from the presentation for the Product Owner with the analysis of the current flow, the technical limitations and the screens affected by the vertical version.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "New Look & Feel: from 2D to 3D",
            blocks: [
              {
                label: "What I did",
                text: "I analyzed the proposal OXXO's team already had and looked for visual references of the brand identity — all I had was the brand book: OXXO's colors and general guidelines, nothing more specific. Starting from those references, I put together a vision board and presented two graphic-guideline proposals: a simpler one that migrated what already existed with a 2D perspective, and another in a 3D style, which was the one chosen because the brand's graphic references pointed toward evoking a friendly perception and connecting with the customer. I built a color palette for the iconography, with variants for primary and secondary colors, etc. Graphic materials were built on a grid for the illustrations; existing icons were kept, and I designed the new ones that were needed. With all of this, I migrated the UI Kit that had existed since MVP1 into a more robust one, with new elements and better documentation.",
              },
            ],
            media: {
              label: "Robust UI Kit: documented illustrations, palette, and components",
              src: "/img/pantallas/autocobro/ui-kit.webp",
              alt: "UI Kit of the new self-checkout Look & Feel: 3D-style illustrations, color palette and documented components.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Audio alerts and GIFs",
            blocks: [
              {
                label: "Audio alerts — What I did",
                text: "I created the spoken-message alerts myself in Adobe Audition (to avoid using third-party voices without rights) and downloaded the confirmation and error alerts from a sound library. 6 audio alerts were integrated into production.",
              },
              {
                label: "Alert GIFs — What I did",
                text: "I also designed animated GIFs for alerts that needed to grab the attendant's attention immediately — like \"Help\" and the validation of age-restricted product sales — to make self-checkout more eye-catching right at those critical points in the flow.",
              },
            ],
            media: {
              label: "Animated alert: Help / age-restricted sale validation",
              src: "/img/pantallas/autocobro/alertas.gif",
              alt: "Animated self-checkout alert asking for the attendant's help to validate the sale of an age-restricted product.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Cross-team coordination",
            blocks: [
              {
                label: "What I did",
                text: "I documented the entire handoff in a master spreadsheet with before/after for each screen and links to Figma — it became the single source of truth so development and QA didn't have to ask me one by one — and I shared the specs via Figma Dev Mode with the three developers.",
              },
            ],
            media: {
              label: "Master handoff spreadsheet: before/after by screen and Figma links",
              src: "/img/pantallas/autocobro/excel-maestro.webp",
              alt: "Master handoff spreadsheet with the before and after of each screen and the links to Figma.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "The \"Purchase Summary\" modal",
            intro:
              "When we ran the pilot tests, we found that people were waiting a long time for the modal to close on its own: they'd tap the screen and nothing happened. This created lines and long wait times.",
            blocks: [
              {
                label: "What I did",
                text: "Together with Sofi, we ran 39 remote usability tests on Maze, over 2 days, to validate which of 3 variants communicated best that you needed to tap or scan to continue. I proposed the variant with an **X** to close the modal, a pattern people recognize without reading.",
              },
              {
                label: "How I validated it — usability test",
                text: "It won, but not without iteration — heat maps showed that 7 out of 13 users tapped the total and the item count thinking they were buttons. I removed the yellow outline those elements shared with the action buttons, and together with development, we agreed the entire modal would function as a close zone.",
              },
            ],
            feature: {
              label: "The Maze test",
              stats: [
                { value: "39", label: "Maze tests" },
                { value: "2", label: "Days" },
                { value: "3", label: "Variants" },
                { value: "7 / 13", label: "Tapped the total" },
              ],
              media: [
                {
                  label: "The 3 \"Purchase Summary\" variants tested on Maze",
                  src: "/img/pantallas/autocobro/variantes-maze.webp",
                  alt: "The three variants of the \"Purchase Summary\" modal tested on Maze, side by side.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
                {
                  label: "The same design in vertical and horizontal format",
                  src: "/img/pantallas/autocobro/vertical-horizontal.webp",
                  alt: "Side-by-side comparison of the same design in vertical and horizontal screen format.",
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
        label: "Decision record",
        items: [
          {
            term: "Decision made",
            text: "\"X\" variant to close the modal, validated and adjusted with Maze data; pay button position held with benchmark + Jakob's Law; 3D UI Kit style chosen over a simpler 2D alternative, for the friendly perception OXXO wanted.",
          },
          {
            term: "Discarded alternative",
            text: "Splitting the Spin card + identification decision into two steps (not approved, PO's fewer-clicks criterion); 2D graphic-guideline proposal (3D was chosen instead).",
          },
          {
            term: "Accepted trade-off",
            text: "Execution speed (14 s) was prioritized over the higher-comprehension variant, by the PO's decision to reduce lines.",
          },
        ],
      },
      {
        kind: "split",
        id: "una-decision",
        title: "A Decision That Didn't Go My Way",
        paragraphs: [
          "One modal asked the customer to make two decisions at once: whether they had a Spin loyalty card and how to identify themselves (physical card or phone). I wanted to split them into two steps to lower the cognitive load — unlike the cashier, the self-checkout customer has no one there to give them context in the moment. The PO prioritized fewer clicks, an internal OXXO criterion, and the decision stayed as a single step.",
        ],
        points: [
          {
            label: "What I changed instead",
            text: "Since the step wasn't split, I improved what I could control — visual hierarchy, proximity between the two option groups, and descriptive icons so each decision read as a distinct block, not as one long question.",
          },
          {
            label: "If I did it again",
            text: "I'd come in with data, not just the cognitive-load argument. A quick test comparing both versions (one step vs. two) would have given the PO something more concrete to weigh against \"fewer clicks,\" instead of leaving it as one criterion's preference against another's.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "The Result",
        stats: [
          { value: "14 s", label: "Vs. 17 s average" },
          { value: "6", label: "Alerts in production" },
          { value: "298.0", label: "Release on time" },
        ],
        items: [
          {
            title: "Direct validation in the pilot store",
            text: "Users no longer tapped outside the modal or mistook the price area for buttons.",
          },
          {
            title: "6 audio alerts in production",
            text: "With original scripting to avoid third-party voice rights.",
          },
          {
            title: "Comprehension tied across the 3 variants tested",
            text: "The X option wasn't the easiest to understand, but it was the fastest to execute (14s vs. an average of 17s for the others) — the PO prioritized that speed to reduce checkout lines.",
          },
          {
            title: "OXXO adopted the master UI Kit",
            text: "As the foundation for its new visual guidelines — the documentation turned out so well that OXXO requested it for their own internal library — and the project shipped on the deadline.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "What I Learned",
        lead: "A pattern isn't just visual — sometimes you have to earn it with data, not with the right argument.",
        paragraphs: [
          "The clearest lesson from the project was how important it is to be very explicit in usability test instructions, so as not to introduce bias into the results.",
          "The second, more honest lesson comes from the Spin card modal: when my cognitive-load argument wasn't enough against the PO's criterion, I understood that specific evidence outweighs a general reason — the same logic I later used, successfully, to defend the pay button's position with the Walmart, Soriana, and Sam's benchmark.",
        ],
      },
    ],
  },

  "buen-fin": {
    slug: "buen-fin",
    shortName: "Buen Fin",
    title: "+3,905% in revenue with a categorized landing page",
    eyebrow: "Buen Fin 2019 · Best Buy Mexico",
    description:
      "Design and development of Best Buy Mexico's Buen Fin landing page: +3,905% in revenue in 2019 and +60% in 2020, splitting each category into its own landing page with complementary products.",
    cardRole: "Web Designer and Developer",
    evidence: "+3,905% revenue",
    facts: [
      { label: "Company", value: "Best Buy Mexico (the Mexican subsidiary, no longer operating)" },
      { label: "Role", value: "Web Designer and Developer — own design and development" },
      { label: "In charge", value: "Of the landing page in 2019 and 2020" },
    ],
    cover: {
      label: "Buen Fin case cover",
      src: "/img/pantallas/buen-fin/cover.webp",
      alt: "Video: a monitor scrolls through Best Buy Mexico's Buen Fin landing page, from the bank-promotions banner to the deals by category.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/buen-fin.jpg" },
    brief: {
      quote: { text: "Any decision on the landing page has an impact amplified by the season's traffic volume." },
      stats: {
        variant: "resultado",
        items: [
          { value: "+3,905%", label: "Revenue 2019" },
          { value: "+98%", label: "Organic traffic 2019" },
          { value: "+60%", label: "Revenue 2020" },
          { value: "+150%", label: "Sessions 2020" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "The Challenge",
        paragraphs: [
          "Buen Fin is Mexico's biggest e-commerce campaign of the year — the equivalent of Black Friday, but spanning several days. Any decision on the landing page has an impact amplified by the season's traffic volume.",
          "Before 2018, the campaign's URL changed every year, which made it impossible to measure or compare historical performance from one edition to the next.",
        ],
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Constraints",
        items: [
          "No fixed URL and no historical measurement before 2018 — there was nothing to compare performance against.",
          "No mentor or UX title yet — I took on Buen Fin alone, drawing on the methodology I was exploring on my own, through meetups and information online.",
          "Two distinct user profiles to serve on the same landing page: people who already knew what product they wanted, and people who were just looking to take advantage of deals.",
          "Built it myself: wireframes → art in Photoshop → prototype in Adobe XD → code (HTML/CSS/JS) on Best Buy's own CMS, reusing already-approved widgets to avoid vulnerabilities.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "My Role",
        tags: ["Web design", "Prototyping", "Front-end development", "SEO & analytics"],
        paragraphs: [
          "2018: alongside my manager, I helped permanently fix the campaign's URL and implement GTM and SEO, so results could be measured going forward.",
          "2019 onward: when my manager left, I was the one who knew the platform best, and the replacement had only just arrived — since I had already pulled off Hot Sale, I was trusted to take Buen Fin on fully: design, prototyping, and development.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "How I Solved It",
        steps: [
          {
            title: "Buen Fin 2019",
            blocks: [
              {
                label: "What I did",
                text: "I built the landing page for both user profiles at once: at the top, a carousel of the best deals for people just looking to take advantage of discounts, rotated daily as inventory ran out; below, categorization by product type for people who already knew what they wanted to buy. I also implemented the early \"best fin\" campaign, defined by Marketing.",
              },
              {
                label: "How I validated it",
                text: "Together with Marketing, we identified the two profiles before designing, and the carousel was adjusted live based on real available inventory each day of the campaign.",
              },
            ],
            media: {
              label: "Buen Fin 2019 landing page: full view with the top carousel and the product categorization",
              src: "/img/pantallas/buen-fin/landing-2019.webp",
              alt: "Best Buy Mexico's Buen Fin 2019 landing page: best-deals carousel at the top and categorization by product type below.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Buen Fin 2020",
            blocks: [
              {
                label: "What I did",
                text: "The landing page with the deals only lived for as long as the campaign ran — that's where the Hotjar analysis for that period came from. The rest of the year, the promotions were turned off and only SEO kept the page alive, usually with a message thanking customers for the previous year's great results and teasing new deals to come. With a full year of real behavioral data in Hotjar, I saw that the carousel was the first thing people clicked on, but the complementary deals (higher-margin for the business) were getting lost for people who already knew what they wanted to buy. I split each category into its own child landing page (e.g. bestbuy-tvs), placed the complementary (attach) products directly within those category promotions, and added an urgency timer.",
              },
            ],
            media: {
              label: "Buen Fin 2020 landing page: full view",
              src: "/img/pantallas/buen-fin/landing-2020.webp",
              alt: "Best Buy Mexico's Buen Fin 2020 landing page with categories split into child landing pages and the urgency timer.",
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
          {
            term: "Decision made",
            text: "Categorized landing + carousel (2019); category-based child landings + complementary products within the promotion + urgency timer (2020).",
          },
          {
            term: "Discarded alternative",
            text: "In 2020, keeping the single carousel was considered, since it had worked the year before, but it was discarded because Hotjar behavior showed it was limiting exposure of complementary deals for people who already knew what they wanted to buy.",
          },
          {
            term: "Accepted trade-off",
            text: "2019, no classic trade-off (it served both user profiles at once); 2020, more build effort in exchange for better offer exposure and margin.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "The Result",
        items: [
          {
            title: "2019",
            text: "+3,905% in revenue and +98% in organic traffic versus the prior year. That organic traffic accounted for roughly 3.1% of the landing page's total revenue.",
          },
          {
            title: "2020",
            text: "+60% in revenue and +150% in sessions versus 2019, attributed to splitting the landings by category and the strategy of placing complementary products within the promotions.",
          },
          {
            title: "Coordination with Best Buy USA",
            text: "I coordinated operationally with the Best Buy USA team on URL and SEO matters.",
          },
        ],
        note: "These are results from two different years, each measured against the immediately prior year — they don't add up together.",
      },
      {
        kind: "learned",
        id: aprendi,
        title: "What I Learned",
        lead: "Sustaining a result and growing it is different from having one lucky break.",
        paragraphs: [
          "2019 was my first campaign completely on my own — sleepless nights, but very satisfying to see the result. What I value most in hindsight isn't just that first result, but what came after: in 2020, instead of repeating the formula that had already worked, I used real behavioral data to question it and evolve it.",
          "Funny enough, it was at Best Buy where I met Sofi — the same colleague who, years later, would validate the Self-Checkout usability tests with me at GTIM.",
        ],
      },
    ],
  },

  "tienda-novartis": {
    slug: "tienda-novartis",
    shortName: "Novartis Store",
    title: "From a visually inconsistent site to an experience that communicates what the customer needs to know",
    eyebrow: "Novartis Store · Novartis",
    description:
      "Continuous diagnosis of the Novartis Store: a UI Kit that unified the site's visual identity with Novartis's own, and clear communication of the billing process that reduced Call Center complaints.",
    cardRole: "Web and UX Expert, Digital Hub",
    evidence: "UI Kit implemented",
    facts: [
      { label: "Company", value: "Novartis (Novartis Store, medication e-commerce)" },
      { label: "Role", value: "Web and UX Expert, Digital Hub, Digital Transformation team" },
      { label: "Period", value: "Continuous responsibility throughout my time there, 2021–2022" },
    ],
    cover: {
      label: "Novartis Store case cover",
      src: "/img/pantallas/tienda-novartis/cover.webp",
      alt: "Video: a monitor scrolls through the Novartis Store site, with its benefits, the section to order medications, and the sign-up button.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    card: { image: "/img/fotos/proyectos/tienda-novartis.jpg" },
    brief: {
      quote: {
        text: "Both the site's visual clarity and how it communicates the billing process are critical pieces for customer trust.",
      },
      stats: {
        variant: "alcance",
        items: [
          { value: "10", label: "URLs diagnosed" },
          { value: "2", label: "Real diagnoses" },
          { value: "2", label: "Agencies directed" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "The Challenge",
        paragraphs: [
          "The Novartis Store cuts out intermediaries in buying medication — much of it expensive and covered by insurers who require the invoice for reimbursement paperwork. There, both the site's visual clarity and how it communicates the billing process are critical pieces for customer trust.",
          "I was responsible for the quality of that experience throughout my entire time at Novartis, with two real diagnoses at different moments: early on, a site with visual inconsistency (colors, typography, buttons, contrast); later, a billing process that was never communicated to the customer and had become one of the Call Center's most frequent complaints.",
        ],
      },
      {
        kind: "numbered",
        id: "restricciones",
        title: "Constraints",
        items: [
          "The site was managed by a third party (first Farmalisto, later BNN for art) — I diagnosed and directed, I didn't execute the code or final art directly.",
          "Every change had to comply with COFEPRIS regulation — for example, categorizing medications by specialty had to avoid suggesting self-medication.",
          "Invoice issuance depended on a fixed technical process (it could only be issued 24 hours after delivery, per return policy) that couldn't be changed — the solution had to be about communication, not process.",
          "Parallel workload: at the same time I was responsible for Medforum and the social media landing pages for therapeutic areas, which eventually led me to delegate execution of the store's improvements.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "My Role",
        tags: ["UX diagnosis", "Design system", "Agency direction", "Accessibility"],
        paragraphs: [
          "I was Web and UX Expert, Digital Hub, within Novartis's Digital Transformation team, reporting to the Digital and E-Commerce Manager. Responsible for ensuring the quality of the Novartis Store experience throughout my entire time there (2021–2022), doing continuous diagnosis and directing the external agencies that executed.",
          "As my workload grew, I proposed to my manager that I delegate execution of the store's improvements and stay in coordination and oversight — following up by email on every change, with its current status and the expected one.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "How I Solved It",
        steps: [
          {
            title: "Visual diagnosis (early 2021)",
            blocks: [
              {
                label: "What I did",
                text: "When I started at Novartis, I mapped the site's 10 content URLs (loyalty program, privacy notice, terms and conditions, product page, registration, and checkout) in a spreadsheet with screenshots and comments per page, drawing on heuristics and accessibility rules — and I also made a real purchase myself as a customer to review visual consistency, accessibility, and SEO from start to finish.",
              },
            ],
            media: {
              label: "Diagnosis spreadsheet “Site Improvements Part 1”: screenshots and findings by URL",
              src: "/img/pantallas/tienda-novartis/mejoras-parte-1.webp",
              alt: "Diagnosis spreadsheet “Site Improvements Part 1” with screenshots and findings for each URL of the site.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Findings and priorities",
            blocks: [
              {
                label: "How I validated it",
                text: "I presented the diagnosis first to my manager, who backed me in presenting it directly to Farmalisto so they could implement the improvements. Among the findings: an off-brand color palette, buttons built with images instead of CSS classes, four typefaces coexisting on the site (Montserrat, Arial, Open Sans) instead of the institutionally defined one (Averta), inconsistent use of orange text to highlight content, product descriptions visually competing with the title, and overlapping text on mobile. I prioritized what was blocking the checkout flow on desktop and mobile — in particular, the lack of contrast on price and cart, something especially critical on a site that sold ophthalmic medications — and left minor improvements, like the product descriptions, for later. In my real purchase, I also found a terminology inconsistency: \"transporte\" instead of \"envío\" (\"shipping\"), the word Mexican users connect with more.",
              },
            ],
            media: {
              label: "Site before and after: palette, typography, buttons, and price and cart contrast",
              src: "/img/pantallas/tienda-novartis/antes-despues.webp",
              alt: "Before and after screenshots of the site showing the findings: color palette, typography, buttons and contrast on the price and the cart.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Design system: the UI Kit",
            blocks: [
              {
                label: "What I did",
                text: "With these findings, I built a UI Kit, first in Adobe XD pulling down Novartis's identity tokens, and migrated it to Figma once Farmalisto told me they didn't use Adobe XD, to make implementation easier for them. I worked closely with the compliance team so proposals like categorizing medications by specialty complied with COFEPRIS without suggesting self-medication.",
              },
            ],
            media: {
              label: "Novartis Store UI Kit: color, typography, and button tokens",
              src: "/img/pantallas/tienda-novartis/ui-kit.webp",
              alt: "Novartis Store UI Kit with Novartis's identity tokens: color palette, Averta typeface, and buttons.",
              ratio: "4 / 3",
              size: "840 × 630 px",
            },
          },
          {
            title: "Diagnosis of uncommunicated billing",
            blocks: [
              {
                label: "What I did",
                text: "The monthly Call Center call review —a recurring practice, not a one-off finding— showed that billing was a recurring complaint. I mapped the checkout flow as it stood (AS IS) with step-by-step screenshots and found that at no point in the process was it communicated that the invoice would arrive after delivery. I asked Farmalisto directly, who explained the actual technical process to me: the invoice could only be issued up to 24 hours after delivery, per return policy — but that logic was never communicated to the customer.",
              },
              {
                label: "How I solved it",
                text: "I took the finding, with my manager, to Farmalisto to have it communicated in the confirmation email and added to the Help section, which already existed on the site. I worked hand-in-hand with the team's content person to write those texts — I identified the need and directed the implementation with the agency; we wrote the copy together.",
              },
            ],
          },
        ],
      },
      {
        kind: "decision",
        label: "Decision record",
        items: [
          {
            term: "Decision made",
            text: "A proprietary UI Kit to standardize color, typography, buttons, and terminology, instead of fixing each inconsistency in isolation; adding the billing-cycle explanation to the confirmation email + Help section, instead of trying to change the technical billing process itself.",
          },
          {
            term: "Discarded alternative",
            text: "Adjusting the checkout flow directly in the CMS to solve billing — technically much harder and slower than the communication solution.",
          },
          {
            term: "Accepted trade-off",
            text: "Diagnosing and directing instead of executing directly, given that the site was run by a third party — communication and visual-standardization solutions (faster via agency) instead of deeper process or code changes.",
          },
        ],
      },
      {
        kind: "split",
        id: "los-limites",
        title: "The Limits of Directing Without Executing",
        paragraphs: [
          "As my management workload grew, I proposed that the agency (by then BNN) do a deeper UX/UI analysis for a full redesign of the checkout flow. I coordinated the start of that work, but I didn't see it through to completion — I can't say I designed it, I only laid the first stone, because time passed before the results came in and I was no longer there to see it finished.",
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "The Result",
        items: [
          {
            title: "Farmalisto implemented the full UI Kit",
            text: "Which unified the site's visual identity with Novartis's own and served as the foundation for the later look & feel refresh.",
          },
          {
            title: "Billing complaints gradually dropped",
            text: "From being among the Call Center's top complaints to mid-tier positions, per the monthly call reviews — and the Call Center started resolving those inquiries by redirecting customers to the Help section.",
          },
          {
            title: "Today the site organizes medications by specialty",
            text: "A categorization built jointly with BNN's research, which I only followed up on, though the initial thread of aligning it with compliance was mine.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "What I Learned",
        lead: "Before proposing a solution, I validate the problem firsthand.",
        paragraphs: [
          "In Remittances it was as an in-store customer; here, it was making a real purchase myself on the Novartis Store to find contrast and terminology failures that a report or a screen review wouldn't necessarily have surfaced — it's an instinct I recognize as my own and a constant one: not settling for what third parties report if I can validate it myself.",
          "The more honest lesson is about the limits of directing without executing: when my management workload grew and the account moved to BNN for the deeper redesign, my real contribution was diagnosing and setting that work in motion — not designing it or seeing it finished, and I acknowledge that without trying to claim the final result as my own.",
        ],
      },
    ],
  },
  // Personal (course) project, not client work: outside caseOrder and the Projects list.
  "cotizador-ia": {
    slug: "cotizador-ia",
    shortName: "AI Quoting Tool",
    title: "AI drafts it, the rules decide it",
    eyebrow: "Smart Quoting Tool for Balloon Decoration · Personal Project",
    description:
      "Personal project: a quoting tool for a balloon-decoration business that separates the rules engine, which calculates the tier and price, from the AI agent in Microsoft Azure AI Foundry, which only drafts the sales proposal.",
    cardRole: "Personal project",
    evidence: "Functional prototype",
    facts: [
      { label: "Project", value: "Final project, \"Fundamentals of Artificial Intelligence with Microsoft Technologies\" course" },
      { label: "Client", value: "Real client: a family member's balloon-decoration business" },
      {
        label: "Public repository",
        value: "github.com/claussfrank/cotizador-globos-ia",
        href: "https://github.com/claussfrank/cotizador-globos-ia",
      },
    ],
    cover: {
      label: "AI Quoting Tool cover",
      src: "/img/pantallas/cotizador-ia/cover.webp",
      alt: "Video: a monitor shows the Smart Quoting Tool for Balloon Decoration as installation options are selected, next to the quote card and the AI-drafted sales proposal.",
      ratio: "16 / 9",
      size: "1920 × 1080 px",
    },
    brief: {
      quote: { text: "The architecture separates who decides from who drafts." },
      stats: {
        variant: "alcance",
        items: [
          { value: "6", label: "RISE-OA stages" },
          { value: "4", label: "Package tiers" },
          { value: "16", label: "User stories" },
          { value: "5", label: "Epics" },
        ],
      },
    },
    blocks: [
      {
        kind: "split",
        id: reto,
        title: "The Challenge",
        paragraphs: [
          "Quoting balloon installations was done by hand: the owner would interpret reference photos, assign a package tier, and calculate the price based on her own judgment. That created delays, inconsistency between quotes, and total dependence on one person's knowledge — if she wasn't available, no one else could quote the same way.",
        ],
      },
      {
        kind: "roles",
        id: "mi-rol",
        title: "My Role",
        tags: ["Research", "Business rules", "Architecture", "Prototype"],
        paragraphs: [
          "I designed and applied my own six-stage framework — **RISE-OA** (Recognize, Investigate, Systematize, Scale, Observe, Adjust) — to adopt AI gradually without losing control of the business process.",
          "I validated it first on a fictional case (Rinosoft) and then applied it in full to this real case, documenting the rules, designing the architecture, and building the functional prototype.",
        ],
      },
      {
        kind: "steps",
        id: resolvi,
        title: "How I Solved It",
        steps: [
          {
            title: "Investigate",
            blocks: [
              {
                label: "What I did",
                text: "I interviewed the business owner to understand how she quotes today. It's my sister's business, so beyond the interview, I know the process firsthand from helping her with installations.",
              },
              {
                label: "Key finding",
                text: "The business logic had to be separated from the AI, so the AI would never calculate the price — that architectural decision comes from here, not from the technical side.",
              },
            ],
          },
          {
            title: "Systematize",
            blocks: [
              {
                label: "What I did",
                text: "I turned the owner's knowledge into documented rules (REGLAS-NEGOCIO.md, \"business rules\"): 4 package tiers (Basic, Smart, Elite, Platinum), with the rule that the highest-category attribute defines the final tier; constraints by structure type (e.g. a hoop or garland doesn't allow signage or a gold table); a configurable intermediary percentage (currently 35%, but not fixed in code); and prices and catalog living in configuration files, not in the code. 16 user stories organized into 5 epics.",
              },
            ],
          },
          {
            title: "Scale",
            blocks: [
              {
                label: "What I did",
                text: "I built cotizador-globos-ia, a web application (Node.js + Express, rules engine in JavaScript, catalog in JSON) connected to an agent in Microsoft Azure AI Foundry. The architecture separates who decides from who drafts: the rules engine calculates the tier and price; the AI agent only receives that already-calculated data and drafts the commercial proposal, the installation description, and the notes — it never invents or changes a price. The master prompt makes that explicit: \"You must not invent prices, modify amounts, change tiers, or invent services not included.\"",
              },
            ],
            feature: {
              media: [
                {
                  label: "Architecture diagram: interface → API → rules engine → rules in JSON, and separately, an AI agent for drafting only",
                  src: "/img/pantallas/cotizador-ia/arquitectura.webp",
                  alt: "Quoting tool architecture diagram: the interface calls the API, the API calls the rules engine that reads the rules in JSON; separately, the AI agent only drafts the proposal.",
                  ratio: "16 / 9",
                  size: "1720 × 968 px",
                },
                {
                  label: "Quoting tool screen: customization form, quote card, and AI-generated commercial proposal",
                  src: "/img/pantallas/cotizador-ia/pantalla.webp",
                  alt: "Quoting tool screen with the installation customization form, the quote card, and the AI-drafted commercial proposal.",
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
        label: "Decision record",
        items: [
          {
            term: "Decision made",
            text: "Separate the rules engine (decides) from the AI agent (drafts); rules and prices live in configuration, not in code.",
          },
          {
            term: "Accepted trade-off",
            text: "Prioritizing fully documenting the business rules before automating, even though that delayed getting to the AI part.",
          },
        ],
      },
      {
        kind: "result",
        id: resultado,
        title: "The Result",
        items: [
          {
            title: "Functional prototype",
            text: "Published in a public repository, with all 4 screens of the complete flow: installation customization, live calculation, AI proposal, and Word download.",
          },
          {
            title: "No real-use metrics yet",
            text: "The system hasn't been measured in production. Instead of inventing a result, I defined concrete indicators for the next stage: time per quote, price consistency between two people quoting the same case, percentage of major edits to the AI's text, tier-classification errors, and conversion to contract.",
          },
          {
            title: "Honest audit of my own prototype",
            text: "Reviewing the repository, I found discrepancies between the documented rules and what the code actually did (a misaligned tier table, the intermediary percentage fixed instead of configurable, the tier's reasoning not being shown). I documented these as concrete improvement actions rather than hiding them.",
          },
        ],
      },
      {
        kind: "learned",
        id: aprendi,
        title: "What I Learned",
        lead: "AI complements a business process — it doesn't replace its rules or its judgment.",
        paragraphs: [
          "The real risk in this kind of project isn't that the AI \"doesn't know how to quote\" — it's that someone hands it that decision without meaning to. Designing the exact boundary between what the rules engine decides and what the AI drafts was the most important product decision in the project, more than any technical choice.",
          "And following the framework in order — understanding before automating — is what let me audit my own result without inventing a success metric I don't have yet.",
        ],
      },
    ],
  },
};
