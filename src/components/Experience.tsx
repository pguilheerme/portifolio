import { i18n, type Lang } from "@/translations/i18n";
import { SectionLabel } from "./Sections/SectionLabel";
import { SectionTitle } from "./Sections/SectionTitle";
import { experiences } from "@/constants/experiences";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Chip } from "./Chip";

export function Experience({ lang }: { lang: Lang }) {
  const t = i18n[lang].experience;

  return (
    <section id="experience" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <SectionLabel>{t.label}</SectionLabel>
          <SectionTitle className="mb-3">
            {t.title.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </SectionTitle>
          <p className="text-foreground/50">{t.subtitle}</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[15px] lg:left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/40 via-border to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="flex gap-8 lg:gap-10"
              >
                {/* Dot */}
                <div className="flex-shrink-0 mt-1">
                  <div
                    className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full border-2 flex items-center justify-center ${exp.current ? "border-indigo-500 bg-indigo-500/10" : "border-border bg-card"}`}
                  >
                    {exp.current ? (
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-foreground/20" />
                    )}
                  </div>
                </div>
                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex flex-wrap items-start gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-foreground">
                          {exp.role[lang]}
                        </h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 text-[10px] rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                            {i18n[lang].experience.label === "Experience"
                              ? "Current"
                              : "Atual"}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-foreground/50">
                        <span className="font-medium text-foreground/70">
                          {exp.company}
                        </span>
                        <span>·</span>
                        <span className="font-mono text-xs">
                          {exp.period[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/55 leading-relaxed mb-4">
                    {exp.description[lang]}
                  </p>
                  <ul className="space-y-1.5 mb-4">
                    {exp.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-foreground/50"
                      >
                        <CheckCircle2
                          size={13}
                          className="text-indigo-400 mt-0.5 flex-shrink-0"
                        />
                        {h[lang]}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
