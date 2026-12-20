import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { EASE_SMOOTH, Reveal } from "./Reveal";
import logo from "../assets/images/logo-var.svg";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.className = "fixed -left-[9999px] top-0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 2000);
  };

  return (
    <section id="contato" className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-3xl text-center space-y-8">
        <Reveal className="space-y-3">
          <img
            src={logo}
            alt={PROFILE.shortName}
            className="h-8 sm:h-10 w-auto mx-auto object-contain mb-8"
          />
          <p className="text-xs font-semibold uppercase tracking-widest text-vibrant-purple">
            Contato
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Vamos conversar?
          </h2>
          <p className="text-sm sm:text-base text-ink-muted max-w-lg mx-auto leading-relaxed">
            Tem uma ideia, projeto ou oportunidade em mente? Me envie um e-mail
            ou conecte-se pelas redes.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleCopyEmail}
            className={`inline-flex items-center justify-center gap-2.5 rounded-full text-white text-sm font-semibold px-6 py-3.5 shadow-soft transition-colors whitespace-nowrap shrink-0 min-w-[180px] sm:min-w-0 ${
              copied
                ? "bg-vibrant-purple"
                : "bg-deep-purple hover:bg-vibrant-purple"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.94 }}
                  transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                  className="inline-flex items-center gap-2"
                >
                  <Check
                    className="w-[18px] h-[18px]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>Copiado!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.94 }}
                  transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                  className="inline-flex items-center gap-2"
                >
                  <Copy
                    className="w-[18px] h-[18px]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>Copiar e-mail</span>
                </motion.span>
              )}
            </AnimatePresence>
            <span className="text-white/60 font-normal hidden sm:inline">
              · {PROFILE.email}
            </span>
          </motion.button>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Matheus Alves"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-5 py-3.5 text-sm font-medium text-ink hover:border-vibrant-purple hover:text-vibrant-purple transition-colors whitespace-nowrap shrink-0"
            >
              LinkedIn
              <ArrowUpRight
                className="w-4 h-4"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Matheus Alves"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-5 py-3.5 text-sm font-medium text-ink hover:border-vibrant-purple hover:text-vibrant-purple transition-colors whitespace-nowrap shrink-0"
            >
              GitHub
              <ArrowUpRight
                className="w-4 h-4"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <p role="status" aria-live="polite" className="sr-only">
          {copied
            ? `Endereço ${PROFILE.email} copiado para a área de transferência.`
            : ""}
        </p>
      </div>
    </section>
  );
}
