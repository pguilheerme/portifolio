import { i18n, type Lang } from "@/translations/i18n";
import { Github, Linkedin, Mail, Globe } from "lucide-react";

export function Footer({
  lang,
  setLang,
  scrollTo,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  scrollTo: (id: string) => void;
}) {
  const t = i18n[lang].footer;
  const nav = i18n[lang].nav;
  const year = new Date().getFullYear();

  const navLinks = [
    { id: "home", label: nav.home },
    { id: "projects", label: nav.projects },
    { id: "experience", label: nav.experience },
    { id: "blog", label: nav.blog },
    { id: "contact", label: nav.contact },
  ];

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <span className="text-indigo-400 text-xs font-mono font-bold">
                  PG
                </span>
              </div>
              <span className="font-semibold text-sm text-foreground">
                Pedro Guilherme
              </span>
            </div>
            <p className="text-xs text-foreground/40 leading-relaxed max-w-xs">
              {t.description}
            </p>
          </div>

          {/* Nav */}
          <div>
            <div className="text-xs text-foreground/30 font-mono uppercase tracking-wider mb-4">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-xs text-foreground/40 hover:text-foreground/80 text-left py-1 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="text-xs text-foreground/30 font-mono uppercase tracking-wider mb-4">
              Connect
            </div>
            <div className="flex gap-2">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Mail, href: "mailto:pedro@example.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-foreground/40 hover:text-foreground hover:border-foreground/20 transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-foreground/30 font-mono">
            © {year} Pedro Guilherme. {t.rights}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-foreground/25">
              {t.madeWith} ♥ {t.in}
            </span>
            <button
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-foreground/40 hover:text-foreground border border-border hover:border-foreground/20 rounded-md transition-all"
            >
              <Globe size={10} /> {lang === "pt" ? "PT-BR" : "EN-US"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
