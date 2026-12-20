import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2 } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { ResilientImage } from "./ResilientImage";
import { EASE_SMOOTH } from "./Reveal";


export function HeroSection() {
  return (
    <section
      id="inicio"
      className="min-h-[80vh] flex items-center px-5 sm:px-8 pt-28 pb-16"
    >
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
            className="space-y-3"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-tight">
              {PROFILE.fullName}
            </h1>
            <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-subtle leading-tight sm:whitespace-nowrap">
              {PROFILE.role}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE_SMOOTH }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1"
          >
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full bg-deep-purple text-white text-sm font-semibold px-6 py-3.5 shadow-soft hover:bg-vibrant-purple hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
            >
              Ver projetos
              <ArrowRight
                className="w-[18px] h-[18px]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-sm font-medium text-ink-muted hover:text-ink hover:bg-black/[0.04] transition-colors whitespace-nowrap shrink-0"
            >
              Sobre mim
              <ArrowDown
                className="w-[18px] h-[18px]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.14, ease: EASE_SMOOTH }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-gradient-to-tr from-soft-lilac via-soft-lilac/40 to-acid-lime/50 blur-2xl opacity-90"
            />
            <div className="relative w-full h-full rounded-full p-2 bg-white border border-black/[0.06] shadow-soft">
              <ResilientImage
                primarySrc={PROFILE.avatar.src}
                fallbackSrc={PROFILE.avatar.fallback}
                alt={PROFILE.avatar.alt}
                fallbackLabel="MA"
                className="w-full h-full object-cover object-top rounded-full bg-soft-lilac/50"
                fallbackClassName="bg-soft-lilac text-deep-purple text-4xl"
                loading="eager"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_SMOOTH }}
              className="absolute -bottom-2 -left-2 sm:left-2 rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.06] shadow-soft px-4 py-2.5 flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-xl bg-soft-lilac text-vibrant-purple flex items-center justify-center shrink-0"
              >
                <Code2 className="w-[18px] h-[18px]" strokeWidth={2} />
              </span>
              <div>
                <p className="text-[11px] font-medium text-ink-subtle leading-none">
                  {PROFILE.focusLabel}
                </p>
                <p className="text-xs font-semibold text-ink mt-0.5 whitespace-nowrap">
                  {PROFILE.focusStack}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
