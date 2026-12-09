import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

// next/font descarga las fuentes en build y las sirve desde el propio sitio
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const fontVars = `${jakarta.variable} ${inter.variable} ${jetbrains.variable}`;
