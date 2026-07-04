import { techCategories } from "@/constants/techCategories";
import { i18n, type Lang } from "@/translations/i18n";
import { useState } from "react";
import { SectionLabel } from "./Sections/SectionLabel";
import { SectionTitle } from "./Sections/SectionTitle";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

export function TechStack({ lang }: { lang: Lang }) {
  const t = i18n[lang].stack;
  const [active, setActive] = useState("frontend");
  const category = techCategories.find((c) => c.id === active)!;

  return (
    <section className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <SectionLabel>{t.label}</SectionLabel>
          <SectionTitle className="mb-4">
            {t.title.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </SectionTitle>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {techCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm transition-all border ${
                  active === cat.id
                    ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                    : "border-border text-foreground/50 hover:text-foreground hover:border-foreground/[0.12]"
                }`}
              >
                <Icon size={13} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Tech items */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {category.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className="group p-1 rounded-xl hover:border-foreground/[0.14] transition-all cursor-default"
            >
              <SpotlightCard
                className="custom-spotlight-card"
                spotlightColor="rgba(0, 0, 255, 0.2)"
              >
                <div
                  className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center text-xs font-bold font-mono"
                  style={{ background: `${item.color}18`, color: item.color }}
                >
                  {item.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="text-sm font-medium text-foreground group-hover:text-foreground/90">
                  {item.name}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
