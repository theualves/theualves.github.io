import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/portfolio";
import { ResilientImage } from "./ResilientImage";
import { EASE_SMOOTH, Reveal } from "./Reveal";

interface ProjectShowcaseProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenDetails: (index: number) => void;
}

export function ProjectShowcase({
  activeIndex,
  onChangeIndex,
  onOpenDetails,
}: ProjectShowcaseProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scrollToCard = (index: number) => {
    const normalized = Math.max(0, Math.min(index, PROJECTS.length - 1));
    onChangeIndex(normalized);
    cardRefs.current[normalized]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  const handleScroll = () => {
    updateScrollButtons();
    const el = scrollRef.current;
    if (!el) return;

    let closestIndex = activeIndex;
    let minDistance = Infinity;
    const containerLeft = el.getBoundingClientRect().left;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const dist = Math.abs(card.getBoundingClientRect().left - containerLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      onChangeIndex(closestIndex);
    }
  };

  return (
    <section
      id="projetos"
      className="scroll-mt-24 py-20 sm:py-28 overflow-x-clip"
    >
      {/* Cabeçalho alinhado ao max-w-6xl */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-10 sm:mb-12">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-vibrant-purple">
              Portfólio Selecionado
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] lg:text-5xl font-bold tracking-[-0.02em] leading-[1.1] text-ink">
              Meus Projetos.{" "}
              <span className="block sm:inline text-ink-muted font-medium">
                Feitos de ponta a ponta.
              </span>
            </h2>
          </div>

          {/* Controles de navegação estilo Apple Store */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Rolar para o projeto anterior"
              disabled={!canScrollLeft}
              onClick={() => scrollToCard(activeIndex - 1)}
              className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] shadow-sm flex items-center justify-center text-ink transition-all hover:bg-white hover:border-vibrant-purple hover:text-vibrant-purple disabled:opacity-35 disabled:pointer-events-none"
            >
              <ArrowLeft
                className="w-[18px] h-[18px]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              aria-label="Rolar para o próximo projeto"
              disabled={!canScrollRight}
              onClick={() => scrollToCard(activeIndex + 1)}
              className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] shadow-sm flex items-center justify-center text-ink transition-all hover:bg-white hover:border-vibrant-purple hover:text-vibrant-purple disabled:opacity-35 disabled:pointer-events-none"
            >
              <ArrowRight
                className="w-[18px] h-[18px]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Prateleira horizontal com arrasto suave no mobile */}
      <Reveal delay={0.08}>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory touch-pan-x overscroll-x-contain scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(2rem,calc((100vw-72rem)/2+2rem))] px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))] pb-8 pt-2
          [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_SMOOTH }}
              onClick={() => {
                onChangeIndex(idx);
                onOpenDetails(idx);
              }}
              className="group relative snap-start shrink-0 cursor-pointer
              w-[85vw] sm:w-[420px] lg:w-[460px]
              flex flex-col justify-between overflow-hidden rounded-[2rem]
              border border-white/80 bg-white/40 backdrop-blur-3xl backdrop-saturate-150
              shadow-[0_18px_45px_-15px_rgba(31,20,66,0.16),inset_0_1px_1.5px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.06)]
              transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_28px_60px_-15px_rgba(31,20,66,0.22),inset_0_1px_1.5px_rgba(255,255,255,1)]"
            >
              {/* 1. Camadas Liquid Glass com as cores vibrantes originais */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-85 ${project.glowClass}`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-70 ${project.orbClass}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-white/45 blur-3xl"
              />

              {/* 2. Véu de leitura suave só no topo: mantém a cor viva, mas dá contraste total à logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-white/85 via-white/60 to-transparent"
              />

              {/* Reflexo especular superior */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />

              {/* Topo enxuto do card: mais respiro, menos ruído */}
              <div className="relative z-10 p-6 sm:p-7 pb-4 flex flex-col gap-3">
                <p className="text-[11px] font-medium tracking-[0.04em] text-ink/55">
                  {project.eyebrow}
                </p>

                <div className="min-h-[2.25rem] flex items-center">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={project.title}
                      className="h-8 sm:h-9 w-auto object-contain drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]"
                    />
                  ) : (
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink">
                      {project.title}
                    </h3>
                  )}
                </div>

                <p className="text-sm text-ink/75 leading-relaxed line-clamp-2">
                  {project.summary}
                </p>

                {/* Tecnologias discretas (máx. 3 no card; todas aparecem no modal) */}
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5 text-[11px] font-mono text-ink/65">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-vibrant-purple/75 shrink-0"
                      />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Imagem do projeto na base */}
              <div className="relative z-10 px-6 sm:px-7 pt-2 mt-auto">
                <div className="overflow-hidden rounded-t-2xl shadow-md">
                  <ResilientImage
                    primarySrc={project.image}
                    fallbackSrc={project.fallbackImage}
                    alt={project.alt}
                    fallbackLabel={project.title}
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackClassName="bg-white/60 text-deep-purple aspect-[16/10]"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              </div>

              {/* Rodapé em vidro leitoso */}
              <div className="relative z-10 flex items-center justify-between gap-4 px-6 sm:px-7 py-4 bg-white/65 backdrop-blur-md border-t border-white/80">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-purple group-hover:text-vibrant-purple transition-colors">
                  Ver detalhes
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Ver código de ${project.title} no GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-white px-4 py-1.5 text-xs font-semibold text-ink shadow-sm hover:bg-white hover:text-vibrant-purple transition-colors"
                >
                  GitHub
                  <Code2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
