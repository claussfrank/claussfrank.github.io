# claussfrank.github.io
Recopilación de diversos  trabajos a lo  largo de mi vida profesional.

## Cómo está armado

Sitio en Next.js + Tailwind CSS, exportado como HTML estático (`out/`) para GitHub Pages. Tiene dos idiomas con las mismas páginas y las mismas anclas:

| Español | Inglés |
|---|---|
| `/` | `/en/` |
| `/remesas`, `/autocobro`, `/buen-fin`, `/tienda-novartis` | `/en/remesas`, `/en/autocobro`, … |

## Dónde se editan los textos

- `content/es/home.ts` y `content/es/cases.ts`: Home y casos de estudio en español.
- `content/en/home.ts` y `content/en/cases.ts`: lo mismo en inglés, **con la misma estructura** (secciones, viñetas e imágenes en el mismo orden).
- `content/ui.ts`: textos fijos de la interfaz (menú, botones, etiquetas) en los dos idiomas.
- `content/types.ts`: tipos compartidos y orden de los casos (`caseOrder`).

Texto entre `**dobles asteriscos**` sale en negritas.

## Imágenes

Hay dos tipos, en carpetas separadas:

- **Pantallas** (capturas de UI, diagramas, tablas): van directo a `public/img/pantallas/<caso>/`, **sin tratamiento** (color real).
- **Fotos** (retrato, portadas de proyecto, fotos de contexto): el original va en `img-src/fotos/…` y se corre `npm run fotos`, que lo entona (blancos → crema, negros → carbón, saturación −10 %) y lo escribe en `public/img/fotos/…` con la misma ruta. Nunca se tratan dos veces porque el original no se toca.

Usa el nombre que indica cada recuadro "Imagen pendiente". Para mostrarla, agrega `ready: true` a esa imagen en los dos archivos de contenido (ES y EN).

## Comandos

```bash
npm run dev          # sitio local en http://localhost:3000
npm run check:i18n   # revisa que español e inglés tengan la misma estructura
npm run build        # corre el check, genera out/ y copia out/en.html → out/en/index.html
```
