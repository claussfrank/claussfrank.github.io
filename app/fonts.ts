import { Anton, Plus_Jakarta_Sans } from "next/font/google";

// Solo 2 tipografías (especificación editorial §3).
// next/font descarga las fuentes en build y las sirve desde el propio sitio.

// Plus Jakarta Sans: subtítulos, texto de lectura y etiquetas
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Anton: titulares en mayúsculas y cifras grandes (estilo cartel)
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const fontVars = `${jakarta.variable} ${anton.variable}`;
