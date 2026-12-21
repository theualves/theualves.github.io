import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Code2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PROJECTS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { EASE_SMOOTH } from './Reveal';

interface ProjectModalProps {
  projectIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ProjectModal({ projectIndex, onClose, onNavigate }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = projectIndex !== null;
  const project = isOpen ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || projectIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((projectIndex + 1) % PROJECTS.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((projectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, projectIndex, onClose, onNavigate]);

  const handleGoToContact = () => {
    onClose();
    window.requestAnimationFrame(() => {
      const target = document.getElementById('contato');
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  };

  return (
    <AnimatePresence>
      {project && projectIndex !== null && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-deep-purple/65 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            key="project-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: EASE_SMOOTH }}
            className="relative flex flex-col w-full max-w-3xl max-h-[92vh] sm:max-h-[90vh] overflow-hidden rounded-[2rem] border border-white/85 bg-white/80 backdrop-blur-3xl backdrop-saturate-150 shadow-[0_40px_100px_-20px_rgba(20,10,50,0.45),inset_0_1px_1.5px_rgba(255,255,255,1)]"
          >
            {/* Camadas Liquid Glass com as cores dinâmicas do projeto */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-45 transition-all duration-700 ${project.glowClass}`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full blur-3xl opacity-55 transition-colors duration-700 ${project.orbClass}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/60 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/35 via-white/65 to-white/95"
            />

            {/* Brilho especular superior */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-white to-transparent"
            />

            {/* Botão de fechar flutuante */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-40 w-10 h-10 rounded-full bg-white/85 backdrop-blur-xl ring-1 ring-black/[0.08] shadow-md flex items-center justify-center text-ink hover:bg-white hover:text-vibrant-purple transition-all hover:scale-105 active:scale-95"
            >
              <X className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
            </button>

            {/* Área rolável com scrollbar moderna */}
            <div
              className="relative z-10 overflow-y-auto flex-1
              [scrollbar-width:thin] [scrollbar-color:rgba(99,60,180,0.28)_transparent]
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-deep-purple/20
              hover:[&::-webkit-scrollbar-thumb]:bg-deep-purple/35"
            >
              {/* Hero image edge-to-edge no topo */}
              <div className="relative overflow-hidden bg-white/30">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                  >
                    <ResilientImage
                      primarySrc={project.image}
                      fallbackSrc={project.fallbackImage}
                      alt={project.alt}
                      fallbackLabel={project.title}
                      className="w-full aspect-[16/10] sm:aspect-[16/9] object-cover object-top"
                      fallbackClassName="bg-white/60 text-deep-purple aspect-[16/10] sm:aspect-[16/9]"
                      loading="eager"
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Transição suave da imagem para o corpo do modal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/90 via-white/30 to-transparent"
                />
              </div>

              {/* Conteúdo principal */}
              <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-8 space-y-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                    className="space-y-7"
                  >
                    {/* Cabeçalho editorial */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-vibrant-purple/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-vibrant-purple">
                          {project.eyebrow}
                        </span>
                        <span className="text-xs font-medium text-ink-subtle tabular-nums">
                          {project.role} <span aria-hidden="true" className="mx-1">·</span>{' '}
                          {project.year}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {project.logo ? (
                          <div className="min-h-[2.5rem] flex items-center">
                            <img
                              src={project.logo}
                              alt={project.title}
                              id="project-modal-title"
                              className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]"
                            />
                          </div>
                        ) : (
                          <h2
                            id="project-modal-title"
                            className="font-display text-2xl sm:text-[2rem] font-bold tracking-[-0.025em] leading-tight text-ink"
                          >
                            {project.title}
                          </h2>
                        )}

                        {/* Stack em font-mono sem visual de botão */}
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono text-ink/70">
                          {project.tags.map((tag) => (
                            <span key={tag} className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-vibrant-purple/80 shrink-0"
                              />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Visão geral e Desafio em sub-superfícies suaves */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white/60 ring-1 ring-black/[0.045] p-5 space-y-2">
                        <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">
                          Visão geral
                        </h3>
                        <p className="text-[14.5px] text-ink/85 leading-[1.65]">
                          {project.details.overview}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/60 ring-1 ring-black/[0.045] p-5 space-y-2">
                        <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">
                          Desafio
                        </h3>
                        <p className="text-[14.5px] text-ink/85 leading-[1.65]">
                          {project.details.challenge}
                        </p>
                      </div>
                    </div>

                    {/* Destaques com ícone discreto */}
                    <div className="space-y-3.5 pt-1">
                      <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">
                        Destaques do projeto
                      </h3>
                      <ul className="space-y-2.5">
                        {project.details.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-[14.5px] text-ink/85 leading-[1.6]"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-1 w-4 h-4 text-vibrant-purple shrink-0"
                              strokeWidth={2}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Rodapé fixo responsivo com acabamento em vidro */}
            <div className="relative z-20 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-black/[0.06] bg-white/80 backdrop-blur-xl px-5 sm:px-8 py-4">
              {/* Navegação + contador 01 / 03 */}
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2 order-2 sm:order-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((projectIndex - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  aria-label="Ver projeto anterior"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white ring-1 ring-black/[0.08] px-3.5 py-2.5 sm:py-2 text-xs font-semibold text-ink hover:ring-vibrant-purple/40 hover:text-vibrant-purple transition-all whitespace-nowrap active:scale-[0.98]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  Anterior
                </button>
                <span className="hidden sm:inline-block px-1.5 text-[11px] font-mono text-ink-subtle tabular-nums">
                  {String(projectIndex + 1).padStart(2, '0')} /{' '}
                  {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((projectIndex + 1) % PROJECTS.length)}
                  aria-label="Ver próximo projeto"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white ring-1 ring-black/[0.08] px-3.5 py-2.5 sm:py-2 text-xs font-semibold text-ink hover:ring-vibrant-purple/40 hover:text-vibrant-purple transition-all whitespace-nowrap active:scale-[0.98]"
                >
                  Próximo
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Ações principais */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-2.5 sm:gap-3 order-1 sm:order-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white ring-1 ring-black/[0.08] text-ink text-sm font-semibold px-5 py-2.5 hover:ring-vibrant-purple/40 hover:text-vibrant-purple transition-all whitespace-nowrap w-full sm:w-auto active:scale-[0.98]"
                >
                  GitHub
                  <Code2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleGoToContact}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-deep-purple text-white text-sm font-semibold px-5 py-2.5 shadow-[0_8px_20px_-6px_rgba(109,40,217,0.45)] hover:bg-vibrant-purple transition-all whitespace-nowrap w-full sm:w-auto active:scale-[0.98]"
                >
                  Conversar sobre este projeto
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
