import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { STACK_FILTERS, STACK_ITEMS, type StackCategory, type TechId } from '../data/portfolio';
import { EASE_SMOOTH, Reveal } from './Reveal';
import { TechIcon } from './TechIcons';

export function StackSection() {
  const [activeFilter, setActiveFilter] = useState<StackCategory>('all');
  const [hoveredId, setHoveredId] = useState<TechId | null>(null);
  const [selectedId, setSelectedId] = useState<TechId | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.categories.includes(activeFilter));

  const activeInfoId = hoveredId ?? selectedId;
  const activeItem = activeInfoId
    ? visibleItems.find((item) => item.id === activeInfoId) ?? null
    : null;

  const handleFilterChange = (category: StackCategory) => {
    setActiveFilter(category);
    setHoveredId(null);
    if (selectedId) {
      const stillVisible =
        category === 'all' ||
        STACK_ITEMS.some((item) => item.id === selectedId && item.categories.includes(category));
      if (!stillVisible) {
        setSelectedId(null);
      }
    }
  };

  return (
    <section id="stack" className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-vibrant-purple">
              Ferramentas &amp; Linguagens
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Tecnologias e habilidades
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar tecnologias"
            className="flex flex-nowrap items-center gap-2 md:gap-1 -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:p-1.5 md:rounded-full md:bg-white md:border md:border-black/[0.06] md:shadow-sm overflow-x-auto touch-pan-x overscroll-x-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:self-auto"
          >
            {STACK_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`relative rounded-full px-4 py-2 md:py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'font-semibold text-white'
                      : 'font-medium text-ink-muted hover:text-ink bg-white md:bg-transparent border border-black/[0.06] md:border-0 shadow-sm md:shadow-none'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeStackFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-deep-purple"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="space-y-6">
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => {
                const isSelected = selectedId === item.id;
                const isActive = activeItem?.id === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    aria-pressed={isSelected}
                    onHoverStart={() => setHoveredId(item.id)}
                    onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                    onClick={() => setSelectedId((prev) => (prev === item.id ? null : item.id))}
                    className={`group rounded-2xl bg-white border p-5 flex flex-col items-center justify-center gap-3 text-center hover:shadow-soft transition-colors ${
                      isActive
                        ? item.hoverBorder === 'lime'
                          ? 'border-acid-lime shadow-soft'
                          : 'border-vibrant-purple/60 shadow-soft'
                        : 'border-black/[0.06]'
                    }`}
                  >
                    <TechIcon
                      id={item.id}
                      className={`w-8 h-8 transition-colors ${
                        isActive ? 'text-vibrant-purple' : 'text-ink group-hover:text-vibrant-purple'
                      }`}
                    />
                    <span className="text-xs font-semibold text-ink">{item.name}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="min-h-[28px] flex items-center justify-center text-center">
            <AnimatePresence mode="wait">
              {activeItem ? (
                <motion.p
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                  className="text-xs sm:text-sm text-ink-muted"
                >
                  <span className="font-semibold text-ink">{activeItem.name}</span>
                  <span aria-hidden="true" className="mx-2 text-ink-subtle">
                    ·
                  </span>
                  <span>{activeItem.usage}</span>
                </motion.p>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs text-ink-subtle"
                >
                  Passe o mouse ou clique em uma tecnologia para ver onde foi usada.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
