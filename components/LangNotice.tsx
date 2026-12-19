"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { otherLangPath } from "@/content/site";
import type { Lang } from "@/content/types";
import { t } from "@/content/ui";
import { Close } from "./Icons";

/**
 * Aviso que aparece solo cuando la Home cambió de idioma sola según el navegador
 * (ver LangRedirect). Se puede cerrar y ofrece regresar al otro idioma.
 */
export default function LangNotice({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const ui = t(lang);
  const target = otherLangPath(pathname);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("cf-autolang") !== lang) return;
      sessionStorage.removeItem("cf-autolang");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage solo existe en el navegador
      setShow(true);
    } catch {}
  }, [lang]);

  if (!show) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-3 pl-5 text-sm shadow-lg"
    >
      <p className="flex-1">
        {ui.lang.notice}{" "}
        <a
          href={target.href}
          hrefLang={target.lang}
          lang={target.lang}
          className="link-inline"
          onClick={() => {
            try {
              localStorage.setItem("cf-lang", target.lang);
            } catch {}
          }}
        >
          {ui.lang.noticeLink}
        </a>
      </p>
      <button
        type="button"
        onClick={() => {
          try {
            localStorage.setItem("cf-lang", lang);
          } catch {}
          setShow(false);
        }}
        aria-label={ui.lang.dismiss}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:text-accent"
      >
        <Close />
      </button>
    </div>
  );
}
