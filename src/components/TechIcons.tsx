import type { TechId } from '../data/portfolio';

interface TechIconProps {
  id: TechId;
  className?: string;
}

export function TechIcon({ id, className = 'w-8 h-8' }: TechIconProps) {
  switch (id) {
    case 'react':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11.5h4.5M9.75 11.5v6.5M14.5 16.8c.5.7 1.3 1.1 2.2 1.1 1.2 0 2-.6 2-1.6 0-.9-.6-1.3-1.8-1.7l-.7-.2c-1-.3-1.5-.7-1.5-1.4 0-.9.8-1.5 1.9-1.5.8 0 1.4.3 1.8.8" />
        </svg>
      );
    case 'javascript':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M11 11.5v4.8c0 1.2-.7 1.8-1.8 1.8-.6 0-1.1-.2-1.5-.6M14.2 16.9c.5.7 1.2 1.1 2.1 1.1 1.1 0 1.9-.6 1.9-1.5s-.6-1.3-1.7-1.6l-.7-.2c-1-.3-1.5-.7-1.5-1.4 0-.9.8-1.5 1.8-1.5.8 0 1.4.3 1.8.8" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      );
    case 'html5':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 8h8l-.3 3H8.5l.3 3.2 3.2 1 3.2-1 .3-2.2" />
        </svg>
      );
    case 'css3':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 8h8l-3.5 3h3l-.4 3.6-3.1 1-3.1-1-.1-1.3" />
        </svg>
      );
    case 'python':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.2V9h4.5v1H6.5C4.5 10 3 11.4 3 14c0 2.5 1.4 4 3.5 4H8v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6.2C17.5 4.2 15.2 3 12 3z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.2V15H12v-1h5.5c2 0 3.5-1.4 3.5-4 0-2.5-1.4-4-3.5-4H16v2.2c0 1.6-1.2 2.8-3 2.8H9c-1.5 0-2.5 1-2.5 2.5v4.3C6.5 19.8 8.8 21 12 21z" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="4 4 20 4 12 12 20 20 4 20" />
          <line x1="4" y1="12" x2="12" y2="4" />
        </svg>
      );
    case 'mysql':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
        </svg>
      );
    case 'unity':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3z" />
          <path d="M12 12l7.5-4.7M12 12v8M12 12L4.5 7.3" />
        </svg>
      );
    case 'figma':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <circle cx="15" cy="12" r="3" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" />
        </svg>
      );
    case 'github':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
  }
}
