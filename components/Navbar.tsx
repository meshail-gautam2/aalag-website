'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';

import Logo from '@/components/Logo';
import { NAV_LINKS, SITE } from '@/lib/site';

/**
 * A plain bar: the client's lockup, their six menu items, one action. No blur, no shadow,
 * no divider. Once the page scrolls the bar takes a one-step tone change so it separates
 * from white sections without a line.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when the viewport grows past the breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || open ? 'bg-brand-mist' : 'bg-white'
      }`}
    >
      <nav
        aria-label="Main"
        className="container-page flex h-16 items-center justify-between gap-6 md:h-[72px]"
      >
        <Logo size={40} />

        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="whitespace-nowrap text-[0.9375rem] font-medium text-brand-dark decoration-brand-accent decoration-2 underline-offset-[0.4em] transition-colors hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden whitespace-nowrap !min-h-[2.75rem] !px-5 !py-2 lg:inline-flex"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-pill bg-brand-light text-brand-dark transition-colors hover:bg-brand-dark hover:text-white lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: large type, full width, one action at the foot. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-brand-mist lg:hidden"
      >
        <ul className="container-page flex flex-col py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-[1.75rem] font-bold tracking-tight text-brand-dark transition-colors hover:text-brand-tealInk"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enquire Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
