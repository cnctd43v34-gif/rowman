'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartButton } from './CartButton';

// =============================================================================
// Navbar — two states:
//   1. EXPANDED (at top of page): logo left, nav links center, cart+login right
//   2. COLLAPSED (after scrolling past threshold):
//        - top bar fades out
//        - centered logo + hamburger floats above the page
//        - clicking logo → scroll to top of homepage
//        - clicking hamburger → opens full-screen menu overlay
// =============================================================================

const COLLAPSE_THRESHOLD = 200; // px scrolled before collapse

const NAV_LINKS = [
  { label: 'Season Drop', href: '/#season' },
  { label: 'Essentials', href: '/#essentials' },
  { label: 'Philosophy', href: '/philosophy' },
  { label: 'Ethos', href: '/ethos' },
  { label: 'Journal', href: '/#journal' },
  { label: 'Patient Files', href: '/#files' },
  { label: 'Join', href: '/#join' },
];

export function Navbar({ cartLabel = 'Cart', loginLabel = 'Patient Login' }: { cartLabel?: string; loginLabel?: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll position to toggle collapsed state
  useEffect(() => {
    function onScroll() {
      setCollapsed(window.scrollY > COLLAPSE_THRESHOLD);
    }
    onScroll(); // run on mount in case page loads scrolled
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close menu on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setMenuOpen(false); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* ============================================================ */}
      {/* EXPANDED BAR — visible at top, fades out on scroll            */}
      {/* ============================================================ */}
      <motion.nav
        animate={{ opacity: collapsed ? 0 : 1, y: collapsed ? -20 : 0 }}
        transition={{ duration: 0.25 }}
        style={{ pointerEvents: collapsed ? 'none' : 'auto' }}
        className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-black/45 backdrop-blur-2xl"
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3" aria-label="ROWMAN home">
            <Image
              src="/brand/wordmark.png"
              alt="+(I AM) ROWMAN™"
              width={160}
              height={28}
              priority
              className="invert h-7 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-8 text-xs uppercase tracking-[0.22em] text-white/65 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} className="transition hover:text-accent-soft" href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <CartButton label={cartLabel} />
            <button className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent-soft">
              {loginLabel}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ============================================================ */}
      {/* COLLAPSED — centered logo + hamburger, always visible          */}
      {/* ============================================================ */}
      <motion.div
        animate={{ opacity: collapsed ? 1 : 0, y: collapsed ? 0 : -20 }}
        transition={{ duration: 0.25 }}
        style={{ pointerEvents: collapsed ? 'auto' : 'none' }}
        className="fixed left-0 right-0 top-0 z-40"
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-center px-6 py-5">
          {/* Centered logo — clicking returns to top of homepage */}
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="ROWMAN home"
            className="rounded-full bg-black/55 px-6 py-2.5 backdrop-blur-2xl ring-1 ring-white/10 transition hover:ring-accent-soft/40"
          >
            <Image
              src="/brand/wordmark.png"
              alt="+(I AM) ROWMAN™"
              width={140}
              height={24}
              className="invert h-5 w-auto"
            />
          </Link>

          {/* Menu button — floats to the right of center */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="absolute right-6 grid h-11 w-11 place-items-center rounded-full bg-black/55 backdrop-blur-2xl ring-1 ring-white/10 transition hover:ring-accent-soft/40"
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className="flex flex-col gap-[5px]">
              <span className="block h-[1.5px] w-5 bg-white" />
              <span className="block h-[1.5px] w-5 bg-white" />
            </span>
          </button>
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* FULL-SCREEN MENU OVERLAY                                       */}
      {/* ============================================================ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#030303]/97 backdrop-blur-3xl"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            {/* Top row inside the overlay — centered logo + close X */}
            <div className="flex items-center justify-center px-6 py-5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-black/40 px-6 py-2.5 ring-1 ring-white/10"
              >
                <Image
                  src="/brand/wordmark.png"
                  alt="+(I AM) ROWMAN™"
                  width={140}
                  height={24}
                  className="invert h-5 w-auto"
                />
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute right-6 grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:ring-accent text-white/70 hover:text-accent-soft"
              >
                ✕
              </button>
            </div>

            {/* Big menu links */}
            <nav className="grid h-[calc(100vh-92px)] place-items-center px-6">
              <ul className="flex flex-col gap-7 text-center">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-4xl font-bold uppercase tracking-[-0.02em] transition hover:text-accent-soft md:text-6xl"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + NAV_LINKS.length * 0.05, duration: 0.3 }}
                  className="mt-6"
                >
                  <button className="rounded-full border border-white/20 px-7 py-3 text-xs uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent-soft">
                    {loginLabel}
                  </button>
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
