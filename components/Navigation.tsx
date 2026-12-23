'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const MENU_ITEMS = [
  { href: '/faire-ecrire-sa-biographie', label: 'Les étapes', desktop: true },
  { href: '/offrir-une-biographie', label: 'Offrir', desktop: true },
  { href: '/tarif-biographe', label: 'Tarif', desktop: true },
  { href: '/avis', label: 'Avis', desktop: true },
  { href: '/qui-suis-je', label: 'Qui suis-je ?', desktop: true },
  { href: '/conseils', label: 'Conseils', desktop: true },
  { href: '/pourquoi-ecrire-ses-memoires', label: 'Pourquoi écrire ses mémoires', desktop: false },
  { href: '/contact', label: 'Contact', desktop: false },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-cream shadow-[0_1px_2px_rgb(34_48_63/0.04),0_4px_12px_rgb(34_48_63/0.04)]">
      <div className="mx-auto flex h-[76px] max-w-[1160px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3 md:gap-4" onClick={closeMenu}>
          <Image src="/logo-delphine.png" alt="" width={392} height={259} sizes="92px" priority className="h-12 w-auto md:h-[60px]" />
          <span className="font-serif text-[17px] font-semibold leading-tight text-ink md:text-[22px]">
            Delphine de Lapeyrière
            <span className="hidden font-sans text-sm font-normal text-navy-light md:block">Biographe familiale</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 text-[17px] text-ink xl:flex">
          {MENU_ITEMS.filter((item) => item.desktop).map((item) => (
            <li key={item.href}>
              <a href={item.href} className="underline-offset-[6px] hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="tel:+33619426686"
          className="hidden min-h-11 items-center whitespace-nowrap text-lg font-bold text-ink xl:inline-flex"
        >
          06 19 42 66 86
        </a>

        <div className="relative xl:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="min-h-11 rounded-full bg-cream-dark px-5 text-[17px] font-semibold text-ink"
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? 'Fermer' : 'Menu'}
          </button>
          {isMenuOpen && (
            <ul
              id="menu-mobile"
              className="absolute right-0 top-14 w-[min(300px,calc(100vw-40px))] rounded-2xl bg-white p-2 shadow-xl"
            >
              {MENU_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-4 py-3 text-lg text-ink hover:bg-cream-dark"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="tel:+33619426686" className="block rounded-xl px-4 py-3 text-lg font-bold text-ink hover:bg-cream-dark">
                  06 19 42 66 86
                </a>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
