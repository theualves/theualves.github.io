import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from 'lucide-react';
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-purple/60 backdrop-blur-md"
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
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: EASE_SMOOTH }}
            className="relative flex flex-col w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 backdrop-blur-3xl backdrop-saturate-150 shadow-[0_32px_80px_-20px_rgba(31,20,66,0.35),inset_0_1px_1.5px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.06)]"
          >
            {/* Camadas de fundo Liquid Glass mais suaves para priorizar a leitura */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-25 transition-all duration-700 ${project.glowClass}`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full blur-3xl opacity-35 transition-colors duration-700 ${project.orbClass}`}
            />
            {/* Véu de leitura: deixa o topo com mais cor e a área de texto bem limpa */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/55 to-white/85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white to-transparent"
            />

            {/* Botão de fechar flutuante */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-30 w-10 h-10 rounded-full bg-white/75 backdrop-blur-md border border-white/90 shadow-sm flex items-center justify-center text-ink hover:bg-white hover:text-vibrant-purple transition-colors"
            >
              <X className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
            </button>

            {/* Área rolável com scrollbar moderna */}
            <div
              className="relative z-10 overflow-y-auto flex-1 p-5 sm:p-8 space-y-6
              [scrollbar-width:thin] [scrollbar-color:rgba(99,60,180,0.28)_transparent]
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-deep-purple/20
              hover:[&::-webkit-scrollbar-thumb]:bg-deep-purple/35"
            >
              {/* Imagem limpa (sem borda branca) */}
              <div className="space-y-4">
                <div className="pr-12">
                  <span className="inline-flex items-center rounded-full bg-white/60 backdrop-blur-md border border-white/80 px-3 py-1 text-xs font-semibold text-ink-muted">
                    {project.eyebrow}
                  </span>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-md">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                    >
                      <ResilientImage
                        primarySrc={project.image}
                        fallbackSrc={project.fallbackImage}
                        alt={project.alt}
                        fallbackLabel={project.title}
                        className="w-full aspect-[16/10] object-cover object-top"
                        fallbackClassName="bg-white/50 text-deep-purple aspect-[16/10]"
                        loading="eager"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Conteúdo limpo, direto sobre o vidro */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                  className="space-y-6"
                >
                  {/* Título + Meta + Tags */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.06]">
                    <div className="space-y-1">
                      <h2
                        id="project-modal-title"
                        className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink"
                      >
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-subtle font-medium tabular-nums">
                        {project.role} <span aria-hidden="true">·</span> {project.year}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/55 backdrop-blur-md border border-white/80 px-3 py-1 text-xs font-medium text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visão geral e Desafio sem caixas extras */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <h3 className="font-display text-sm font-bold text-ink">Visão geral</h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {project.details.overview}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-sm font-bold text-ink">Desafio</h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {project.details.challenge}
                      </p>
                    </div>
                  </div>

                  {/* Destaques em lista simples */}
                  <div className="space-y-2.5 border-t border-black/[0.06] pt-5">
                    <h3 className="font-display text-sm font-bold text-ink">Destaques do projeto</h3>
                    <ul className="space-y-2">
                      {project.details.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-vibrant-purple shrink-0"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Rodapé fixo responsivo com acabamento em vidro */}
            <div className="relative z-20 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/70 bg-white/65 backdrop-blur-xl px-5 sm:px-8 py-4">
              {/* Navegação entre projetos: 2 botões simétricos no mobile */}
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2 order-2 sm:order-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((projectIndex - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  aria-label="Ver projeto anterior"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/70 border border-white/85 px-3.5 py-2.5 sm:py-2 text-xs font-medium text-ink hover:bg-white hover:text-vibrant-purple transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((projectIndex + 1) % PROJECTS.length)}
                  aria-label="Ver próximo projeto"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/70 border border-white/85 px-3.5 py-2.5 sm:py-2 text-xs font-medium text-ink hover:bg-white hover:text-vibrant-purple transition-colors whitespace-nowrap"
                >
                  Próximo
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Ações principais: empilhadas e em largura total no mobile */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-2.5 sm:gap-3 order-1 sm:order-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/75 border border-white/90 text-ink text-sm font-semibold px-5 py-2.5 hover:bg-white transition-colors whitespace-nowrap w-full sm:w-auto"
                >
                  GitHub
                  <Code2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleGoToContact}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-deep-purple text-white text-sm font-semibold px-5 py-2.5 shadow-sm hover:bg-vibrant-purple transition-colors whitespace-nowrap w-full sm:w-auto"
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
