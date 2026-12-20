import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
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
  const [hasSwitched, setHasSwitched] = useState(false);
  const [direction, setDirection] = useState(1);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const project = PROJECTS[activeIndex];

  const selectProject = (nextIndex: number, focusTab = false) => {
    const normalized = (nextIndex + PROJECTS.length) % PROJECTS.length;
    setDirection(nextIndex >= activeIndex ? 1 : -1);
    setHasSwitched(true);
    onChangeIndex(normalized);
    if (focusTab) {
      tabRefs.current[normalized]?.focus();
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectProject(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectProject(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectProject(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectProject(PROJECTS.length - 1, true);
    }
  };

  return (
    <section id="projetos" className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-vibrant-purple">
              Portfólio Selecionado
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Meus Projetos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Selecionar projeto"
              className="inline-flex items-center p-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-sm max-w-full overflow-x-auto"
            >
              {PROJECTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`project-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`project-panel-${item.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectProject(idx)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? "font-semibold text-white"
                        : "font-medium text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectTab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-deep-purple"
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Projeto anterior"
                onClick={() => selectProject(activeIndex - 1)}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/70 backdrop-blur-md border border-black/[0.07] flex items-center justify-center text-ink hover:border-vibrant-purple hover:text-vibrant-purple transition-colors"
              >
                <ArrowLeft
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                aria-label="Próximo projeto"
                onClick={() => selectProject(activeIndex + 1)}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/70 backdrop-blur-md border border-black/[0.07] flex items-center justify-center text-ink hover:border-vibrant-purple hover:text-vibrant-purple transition-colors"
              >
                <ArrowRight
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/30 backdrop-blur-3xl backdrop-saturate-150 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-15px_rgba(31,20,66,0.18),inset_0_1px_1.5px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.08)]">
            {/* Gradiente dinâmico vindo do portfolio.ts */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90 transition-all duration-700 ${project.glowClass}`}
            />

            {/* Orbe de destaque dinâmico vindo do portfolio.ts */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl opacity-80 transition-colors duration-700 ${project.orbClass}`}
            />

            {/* Orbe secundário suave para dar profundidade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/50 blur-3xl"
            />

            {/* Brilho especular superior (reflexo de vidro curvo) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
            />

            {/* Conteúdo acima das camadas de vidro */}
            <div className="relative z-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  id={`project-panel-${project.id}`}
                  role="tabpanel"
                  aria-labelledby={`project-tab-${project.id}`}
                  initial={{ opacity: 0, x: direction > 0 ? 18 : -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -18 : 18 }}
                  transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => onOpenDetails(activeIndex)}
                      aria-label={`Ampliar e ver detalhes do projeto ${project.title}`}
                      className="group block w-full text-left rounded-2xl overflow-hidden shadow-md transition-shadow hover:shadow-hover"
                    >
                      <ResilientImage
                        primarySrc={project.image}
                        fallbackSrc={project.fallbackImage}
                        alt={project.alt}
                        fallbackLabel={project.title}
                        className="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                        fallbackClassName="bg-white/60 text-deep-purple aspect-[16/10]"
                        loading="eager"
                      />
                    </button>
                  </div>

                  <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                    <div className="space-y-3">
                      {project.logo ? (
                        <img
                          src={project.logo}
                          alt={project.title}
                          className="h-9 sm:h-11 w-auto mx-auto lg:mx-0 object-contain"
                        />
                      ) : (
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                          {project.title}
                        </h3>
                      )}
                      <div>
                        <span className="inline-flex items-center rounded-full bg-white/55 backdrop-blur-md border border-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] px-3 py-1 text-xs font-semibold text-ink-muted">
                          {project.eyebrow}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tecnologias sem visual de botão */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-1.5 text-xs font-mono text-ink-muted">
                      {project.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-vibrant-purple/60"
                          />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(activeIndex)}
                        className="inline-flex items-center gap-2 rounded-full bg-deep-purple text-white text-sm font-semibold px-5 py-3 shadow-sm hover:bg-vibrant-purple transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver detalhes
                        <ArrowUpRight
                          className="w-[18px] h-[18px]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver código de ${project.title} no GitHub`}
                        className="inline-flex items-center gap-2 rounded-full bg-white/55 backdrop-blur-md border border-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-ink text-sm font-semibold px-5 py-3 hover:bg-white/80 hover:border-white transition-colors whitespace-nowrap shrink-0"
                      >
                        GitHub
                        <Code2
                          className="w-[18px] h-[18px]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <p role="status" aria-live="polite" className="sr-only">
          {hasSwitched ? `Projeto selecionado: ${project.title}.` : ""}
        </p>
      </div>
    </section>
  );
}
