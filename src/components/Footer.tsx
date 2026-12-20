import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] py-8 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
        <a
          href="#inicio"
          className="flex items-center gap-2 font-display font-semibold text-ink whitespace-nowrap"
        >
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-vibrant-purple" />
          {PROFILE.shortName}
        </a>
        <p>© 2026 {PROFILE.fullName}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
