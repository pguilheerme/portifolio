import { i18n, type Lang } from "@/translations/i18n";
import DarkVeil from "./DarkVeil";
import { motion } from "framer-motion";
import ShinyText from "./ShinyText";
import { Github, Linkedin, Mail } from "lucide-react";
import { HeroMockup } from "./HeroMockup";

export function Hero({ lang }: { lang: Lang; scrollTo: (id: string) => void }) {
  const t = i18n[lang];

  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden flex items-center pt-16"
    >
      <div className="absolute inset-0 z-0 pointer-events-none ">
        <DarkVeil
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={0.5}
          scanlineFrequency={0}
          warpAmount={0}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_480px] gap-16 lg:gap-24 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Greeting */}
            <p className="text-foreground/80 text-lg mb-2 font-light">
              {t.hero.greeting}
            </p>

            {/* Name */}
            <h1 className="text-6xl lg:text-7xl font-bold flex flex-col tracking-tight mb-4 leading-[0.95]">
              <ShinyText
                text="PEDRO"
                speed={2}
                delay={0}
                color="#b5b5b5"
                shineColor="#ffffff"
                spread={120}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
              />
              <ShinyText
                text="GUILHERME"
                speed={2}
                delay={0}
                color="#b5b5b5"
                shineColor="#ffffff"
                spread={120}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
              />
            </h1>

            {/* Title */}
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-indigo-400" />
              <p className="text-indigo-400 font-mono text-sm tracking-wide">
                {t.hero.title}
              </p>
            </div>

            {/* Headline */}
            <p className="text-xl lg:text-2xl text-foreground/80 font-light leading-relaxed mb-4 max-w-xl">
              {t.hero.headline}
            </p>

            {/* Summary */}
            <p className="text-foreground/50 leading-relaxed mb-10 max-w-lg">
              {t.hero.summary}
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                {
                  icon: Github,
                  href: "https://github.com/pguilheerme",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/pedro-guilherme-silva/",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:pedroguinasc2002@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-foreground/40 hover:text-foreground/80 transition-colors"
                >
                  <Icon size={16} />
                  <span className="hidden sm:block text-xs">{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <HeroMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
