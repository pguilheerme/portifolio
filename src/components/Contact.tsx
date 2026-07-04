import { pessoalLinks } from "@/constants/pessoalLinks";
import { i18n, type Lang } from "@/translations/i18n";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, ExternalLink } from "lucide-react";
import { SectionLabel } from "./Sections/SectionLabel";
import { SectionTitle } from "./Sections/SectionTitle";

export function Contact({ lang }: { lang: Lang }) {
  const t = i18n[lang].contact;

  return (
    <section id="contact" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <SectionLabel>{t.label}</SectionLabel>
            <SectionTitle className="mb-6">
              {t.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </SectionTitle>
            <p className="text-foreground/55 leading-relaxed mb-10">
              {t.subtitle}
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "pedroguinasc2002@gmail.com",
                  href: pessoalLinks.email,
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "/in/pedro-guilherme-silva",
                  href: pessoalLinks.linkedin,
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: "@pguilheerme",
                  href: pessoalLinks.github,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-foreground/[0.14] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs text-foreground/40 font-mono mb-0.5">
                      {label}
                    </div>
                    <div className="text-sm text-foreground group-hover:text-indigo-400 transition-colors">
                      {value}
                    </div>
                  </div>
                  <ExternalLink
                    size={13}
                    className="ml-auto text-foreground/20 group-hover:text-foreground/50 transition-colors"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
