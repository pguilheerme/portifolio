import { useState, useEffect } from "react";

import DotGrid from "./components/DotGrid";
import { type Lang } from "./translations/i18n";
import { Navbar } from "./components/Navbar";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStacks";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.style.scrollBehavior = "smooth";
    document.body.style.fontFamily = "'Geist', 'Inter', system-ui, sans-serif";
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <DotGrid
        className="-z-50 fixed inset-0"
        dotSize={5}
        gap={15}
        baseColor="#120726"
        activeColor="#5227FF"
        proximity={120}
        shockRadius={250}
        shockStrength={5}
        resistance={750}
        returnDuration={1.5}
      />

      <div className="fixed inset-0 -z-40 bg-background/60" />

      <main className="relative z-10">
        <Navbar lang={lang} setLang={setLang} scrollTo={scrollTo} />

        <Hero lang={lang} scrollTo={scrollTo} />
        <TechStack lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} />
        <Contact lang={lang} />
        <Footer lang={lang} setLang={setLang} scrollTo={scrollTo} />
      </main>
    </div>
  );
}
