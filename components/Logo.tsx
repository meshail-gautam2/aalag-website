import Image from 'next/image';
import Link from 'next/link';

import { SITE } from '@/lib/site';

/**
 * The client's logo (/public/logo.png, circular with transparent corners) and the lockup
 * they asked for beside it:
 *
 *   AALAG                                   ← the name, large
 *   All About Learn And Grow                ← small
 *   An Online EdTech Training Platform      ← smaller
 *
 * The lettering inside the mark is unreadable below ~80px, which is why the name is set in
 * type next to it.
 */
type LogoProps = {
  /** Rendered pixel size of the mark. */
  size?: number;
  tone?: 'light' | 'dark';
  /** Third line of the lockup. Off in the footer, where the descriptor is already stated. */
  showDescriptor?: boolean;
  className?: string;
};

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/logo.png"
      alt={`${SITE.name} logo`}
      width={size}
      height={size}
      className="shrink-0 rounded-full"
      priority
    />
  );
}

export default function Logo({
  size = 40,
  tone = 'dark',
  showDescriptor = true,
  className = '',
}: LogoProps) {
  const light = tone === 'light';

  return (
    <Link
      href="/#home"
      className={`flex items-center gap-3 ${className}`}
      aria-label={`${SITE.name} — home`}
    >
      <LogoMark size={size} />
      <span className="leading-tight">
        <span
          className={`w-extra block text-[1.25rem] font-extrabold leading-none tracking-[-0.02em] sm:text-[1.45rem] ${
            light ? 'text-white' : 'text-brand-dark'
          }`}
        >
          AALAG
        </span>
        <span
          className={`mt-[0.25rem] block whitespace-nowrap text-[0.6rem] font-bold leading-snug sm:text-[0.66rem] ${
            light ? 'text-brand-accent' : 'text-brand-tealInk'
          }`}
        >
          All About Learn And Grow
        </span>
        {showDescriptor && (
          <span
            className={`block whitespace-nowrap text-[0.53rem] font-medium leading-snug sm:text-[0.58rem] ${
              light ? 'text-white/70' : 'text-brand-muted'
            }`}
          >
            An Online EdTech Training Platform
          </span>
        )}
      </span>
    </Link>
  );
}
