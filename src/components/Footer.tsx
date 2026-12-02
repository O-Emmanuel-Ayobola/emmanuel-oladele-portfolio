import { ArrowUpRight, Command } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onOpenCommand: () => void;
}

export function Footer({ onOpenCommand }: FooterProps) {
  return (
    <footer id="site-footer" className="py-10">
      <div className="paper-inner flex flex-wrap items-center justify-between gap-6">
        <ul
          className="flex flex-wrap items-center gap-6 list-none m-0 p-0"
          aria-label="External profiles"
        >
          <li>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[0.94rem] font-medium group"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
          <li>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[0.94rem] font-medium group"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link text-[0.94rem] font-medium"
            >
              <span>Email</span>
            </a>
          </li>
        </ul>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono-label cursor-pointer bg-transparent border-0 p-0"
            style={{ color: 'var(--color-muted)' }}
          >
            <span>Quick menu</span>
            <span
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[2px] border text-[0.68rem]"
              style={{
                borderColor: 'var(--color-rule)',
                backgroundColor: 'var(--color-bg-soft)',
              }}
            >
              <Command className="w-2.5 h-2.5" />K
            </span>
          </button>

          <span
            className="font-mono-label"
            style={{ color: 'var(--color-muted)' }}
          >
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
