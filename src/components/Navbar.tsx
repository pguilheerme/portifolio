import { i18n, type Lang } from "@/translations/i18n";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GlassSurface from "./GlassSurface";
import FotoPgfrente from "@/assets/pg-front.jpeg";
import { Github, Globe, Linkedin, Menu, X } from "lucide-react";
import { pessoalLinks } from "@/constants/pessoalLinks";

export function Navbar({
  lang,
  setLang,
  scrollTo,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  scrollTo: (id: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = i18n[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { id: "home", label: t.nav.home },
    { id: "projects", label: t.nav.projects },
    { id: "experience", label: t.nav.experience },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden lg:block"
      >
        <motion.div
          animate={{
            width: scrolled ? 960 : 960,
            scale: scrolled ? 0.97 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 24,
          }}
        >
          <GlassSurface
            width={scrolled ? 960 : 960}
            height={70}
            borderRadius={999}
            displace={0.16}
            distortionScale={-80}
            opacity={0.88}
            brightness={42}
            redOffset={0}
            greenOffset={5}
            blueOffset={10}
            className="shadow-[0_20px_80px_rgba(0,0,0,.25)]"
          >
            <div className="flex items-center justify-between h-full px-8">
              {/* Logo */}
              <button
                onClick={() => scrollTo("home")}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
                  <img
                    src={FotoPgfrente}
                    alt="Pedro Guilherme"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                <div className="text-left">
                  <p className="font-semibold text-sm text-foreground">
                    Pedro Guilherme
                  </p>
                  <p className="text-xs text-foreground/50">
                    Fullstack Developer
                  </p>
                </div>
              </button>

              {/* Links */}
              <div className="flex items-center gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="px-4 py-2 rounded-full text-sm text-foreground/60 hover:text-foreground hover:bg-white/10 transition-all"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLang(lang === "pt" ? "en" : "pt")}
                  className="flex items-center gap-2 h-10 px-3 rounded-full hover:bg-white/10 transition-all"
                >
                  <Globe size={15} />
                  <span className="text-xs font-medium">
                    {lang === "pt" ? "PT" : "EN"}
                  </span>
                </button>

                <a
                  href={pessoalLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-all"
                >
                  <Github size={16} />
                </a>

                <a
                  href={pessoalLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-all"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </GlassSurface>
        </motion.div>
      </motion.header>

      {/* mobile menu */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="fixed top-4 left-4 right-4 z-50 lg:hidden"
      >
        <motion.div
          animate={{
            width: "100%",
            scale: scrolled ? 0.97 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 24,
          }}
        >
          <GlassSurface
            width="100%"
            height={70}
            borderRadius={999}
            displace={0.16}
            distortionScale={-80}
            opacity={0.88}
            brightness={42}
            redOffset={0}
            greenOffset={5}
            blueOffset={10}
            className="shadow-[0_20px_80px_rgba(0,0,0,.25)]"
          >
            <div className="flex items-center w-full justify-between h-16 px-5">
              <button
                onClick={() => scrollTo("home")}
                className="font-semibold"
              >
                <div className="text-left">
                  <p className="font-semibold text-sm text-foreground">
                    Pedro Guilherme
                  </p>
                  <p className="text-xs text-foreground/50">
                    Fullstack Developer
                  </p>
                </div>
              </button>

              <button onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </GlassSurface>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                transition={{
                  duration: 0.35,
                }}
                className="mt-3 rounded-3xl"
              >
                <GlassSurface width="100%" borderRadius={28} height="auto">
                  <div className="flex flex-col p-4">
                    {navLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => {
                          setMobileOpen(false);

                          setTimeout(() => {
                            scrollTo(link.id);
                          }, 300);
                        }}
                        className="text-left px-4 py-3 rounded-xl hover:bg-white/5 transition-colors"
                      >
                        {link.label}
                      </button>
                    ))}

                    <div className="flex gap-2 mt-3 pt-3 border-t border-white/10">
                      <button
                        onClick={() => setLang(lang === "pt" ? "en" : "pt")}
                        className="flex-1 h-11 rounded-xl border border-white/10"
                      >
                        {lang === "pt" ? "PT" : "EN"}
                      </button>
                    </div>
                  </div>
                </GlassSurface>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.header>
    </>
  );
}
