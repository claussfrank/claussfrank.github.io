import { contact } from "@/content/home";
import { GitHub, LinkedIn, Mail } from "./Icons";

const links = [
  { href: contact.github, label: "GitHub", Icon: GitHub, external: true },
  { href: contact.linkedin, label: "LinkedIn", Icon: LinkedIn, external: true },
  { href: `mailto:${contact.email}`, label: "Correo", Icon: Mail, external: false },
];

export default function Footer() {
  return (
    <footer className="border-t border-mist">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <ul className="flex flex-wrap gap-2">
          {links.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { rel: "noopener noreferrer" } : {})}
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line px-4 text-[0.95rem] transition-colors hover:border-accent"
              >
                <Icon className="transition-colors group-hover:text-accent" />
                {label}
                {external && <span className="sr-only"> (sitio externo)</span>}
              </a>
            </li>
          ))}
        </ul>
        <p className="eyebrow">© 2026 Claudia Franco</p>
      </div>
    </footer>
  );
}
