import Link from "next/link";
import { navLinks, site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  const domain = site.url.replace(/^https?:\/\//, "");
  return (
    <footer className="border-border text-muted-foreground border-t text-base">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Link
            href="/"
            className="font-display text-foreground text-2xl font-extrabold no-underline"
          >
            {site.name}
            <span className="text-cta">.</span>
          </Link>
          <p className="mt-3">Sites, aplicações e sistemas para o seu negócio.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-foreground text-base font-bold">Navegação</h2>
          <ul className="mt-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground no-underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-foreground text-base font-bold">Contato</h2>
          {/* Links curtos: número e e-mail completos ficam no title (e no próprio link). */}
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={whatsappLink(site.whatsapp, site.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                title={`WhatsApp ${site.whatsapp}`}
                className="hover:text-foreground no-underline"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                title={site.email}
                className="hover:text-foreground no-underline"
              >
                E-mail
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-foreground text-base font-bold">Onde estamos</h2>
          <ul className="mt-3 space-y-2">
            {site.address && <li>{site.address}</li>}
            <li>{site.city}</li>
            <li>Atendimento remoto para todo o Brasil</li>
          </ul>
        </div>
      </div>

      <div className="border-border border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-6 text-sm">
          <span>
            © {site.name}
            {site.cnpj && ` · CNPJ ${site.cnpj}`}
          </span>
          <span>{domain}</span>
        </div>
      </div>
    </footer>
  );
}
