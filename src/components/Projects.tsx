import { i18n, type Lang } from "@/translations/i18n";
import { SectionLabel } from "./Sections/SectionLabel";
import { SectionTitle } from "./Sections/SectionTitle";
import { projects } from "@/constants/projects";
import { motion } from "framer-motion";
import { Chip } from "./Chip";
import { ArrowRight, Github, ExternalLink } from "lucide-react";

export function Projects({ lang }: { lang: Lang }) {
  const t = i18n[lang].projects;

  return (
    <section id="projects" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <SectionLabel>{t.label}</SectionLabel>
            <SectionTitle>
              {t.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </SectionTitle>
          </div>
          <p className="text-foreground/50 max-w-sm text-sm">{t.subtitle}</p>
        </div>

        {(() => {
          const p = projects[0];
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-6 group rounded-2xl border border-border bg-card overflow-hidden hover:border-foreground/[0.14] transition-all"
            >
              <div className="grid lg:grid-cols-2">
                <div
                  className="relative overflow-hidden bg-foreground/[0.03]"
                  style={{ minHeight: "280px" }}
                >
                  <img
                    src={p.image}
                    alt={p.title[lang]}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-80 group-hover:scale-[1.02] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-card/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Chip>{p.category[lang]}</Chip>
                  </div>
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-semibold text-foreground mb-4 leading-snug">
                    {p.title[lang]}
                  </h3>
                  <p className="text-foreground/55 leading-relaxed mb-6 text-sm">
                    {p.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {p.tags.map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg transition-colors">
                      {t.caseStudy} <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })()}

        {/* Grid cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {projects.slice(1).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-foreground/[0.14] transition-all"
            >
              <div className="relative overflow-hidden h-48 bg-foreground/[0.03]">
                <img
                  src={p.image}
                  alt={p.title[lang]}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-[1.03] transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Chip>{p.category[lang]}</Chip>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {p.title[lang]}
                </h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-5">
                  {p.description[lang]}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tags.slice(0, 4).map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-foreground/60 hover:text-foreground border border-border hover:border-foreground/20 rounded-lg transition-all">
                    {t.caseStudy}
                  </button>
                  {p.hasGithub && (
                    <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-foreground/60 hover:text-foreground border border-border hover:border-foreground/20 rounded-lg transition-all">
                      <Github size={12} /> {t.github}
                    </button>
                  )}
                  {p.hasDemo && (
                    <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-foreground/60 hover:text-foreground border border-border hover:border-foreground/20 rounded-lg transition-all">
                      <ExternalLink size={12} /> {t.demo}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
