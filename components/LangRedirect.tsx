import type { Lang } from "@/content/types";

/**
 * Solo en la Home y solo en la primera visita: sugiere el idioma según el navegador.
 * Los enlaces directos a un caso nunca se redirigen. Es la misma lógica del sitio
 * anterior (claves "cf-lang" y "cf-autolang"). Va en línea para que no haya parpadeo.
 * - Home ES: si eligió inglés, o el navegador está en inglés y no ha elegido → /en/
 * - Home EN: si eligió español → /. Nunca al revés, para respetar que entró a /en/.
 */
export default function LangRedirect({ lang }: { lang: Lang }) {
  const js =
    lang === "es"
      ? `try{var s=localStorage.getItem("cf-lang");if(s==="en"){location.replace("/en/")}else if(!s&&(navigator.language||"").toLowerCase().indexOf("en")===0){sessionStorage.setItem("cf-autolang","en");location.replace("/en/")}}catch(e){}`
      : `try{if(localStorage.getItem("cf-lang")==="es")location.replace("/")}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
