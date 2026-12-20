import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, PROFILE, type SectionId } from "../data/portfolio";
import logo from "../assets/images/logo.svg";

interface HeaderProps {
  activeSection: SectionId;
}

export function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-5 inset-x-0 z-50 px-4 pointer-events-none"
    >
      <nav
        aria-label="Navegação principal"
        className="pointer-events-auto mx-auto max-w-2xl flex items-center justify-between gap-3 rounded-full bg-white/80 backdrop-blur-xl border border-black/[0.06] shadow-pill px-4 py-2 sm:px-5"
      >
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          aria-label={PROFILE.shortName}
          className="flex items-center shrink-0"
        >
          <img
            src={logo}
            alt={PROFILE.shortName}
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Links + botão Contato agrupados à direita */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-ink-muted">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? "text-ink font-semibold" : "hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-deep-purple text-white text-xs sm:text-sm font-medium px-4 py-2 hover:bg-vibrant-purple transition-colors whitespace-nowrap shrink-0"
            >
              Contato
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/[0.08] text-ink hover:bg-black/[0.04] transition-colors"
            >
              {mobileOpen ? (
                <X
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="sm:hidden pointer-events-auto mx-auto max-w-2xl mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.06] shadow-soft p-3 fade-slide-in"
        >
          <div className="flex flex-col gap-1 text-sm font-medium text-ink-muted">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? "bg-soft-lilac/70 text-deep-purple font-semibold"
                      : "hover:bg-soft-lilac/60 hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
