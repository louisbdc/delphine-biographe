'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const MENU_ITEMS = [
  { href: '/faire-ecrire-sa-biographie', label: 'Les étapes', desktop: true },
  { href: '/offrir-une-biographie', label: 'Offrir', desktop: true },
  { href: '/tarif-biographe', label: 'Tarif', desktop: true },
  { href: '/avis', label: 'Avis', desktop: true },
  { href: '/qui-suis-je', label: 'Qui suis-je ?', desktop: true },
  { href: '/conseils', label: 'Conseils', desktop: true },
  { href: '/pourquoi-ecrire-ses-memoires', label: 'Pourquoi écrire ses mémoires', desktop: false },
  { href: '/contact', label: 'Contact', desktop: false },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const closeMenu = () => setIsMenuOpen(false);
  // Un article de /conseils/… appartient à la rubrique sans être la page du lien : « true » et non « page ».
  const current = (href: string) => (pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? true : undefined);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <nav className="sticky top-0 z-50 bg-cream shadow-[0_1px_2px_rgb(34_48_63/0.04),0_4px_12px_rgb(34_48_63/0.04)]">
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 lg:shrink-0" onClick={closeMenu}>
          <Image src="/logo-delphine.png" alt="Logo à la plume" width={392} height={259} sizes="92px" priority className="h-12 w-auto md:h-[60px] lg:h-[50px] xl:h-[60px]" />
          <span className="font-serif text-[17px] font-semibold leading-tight text-ink md:text-[22px] lg:text-[17px] xl:text-[20px]">
            Delphine de <span className="lg:block">Lapeyrière</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-[14px] whitespace-nowrap text-[clamp(16px,0.92rem,18px)] text-ink lg:flex xl:gap-[22px] xl:text-[clamp(17px,0.97rem,19px)]">
          {MENU_ITEMS.filter((item) => item.desktop).map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current(item.href)}
                className="inline-flex min-h-[44px] items-center decoration-2 underline-offset-[6px] hover:underline aria-[current]:font-semibold aria-[current]:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-[14px] whitespace-nowrap text-[clamp(16px,0.92rem,18px)] font-bold lg:flex xl:gap-5 xl:text-[clamp(17px,0.97rem,19px)]">
          <a href="tel:+33619426686" className="inline-flex min-h-[44px] items-center text-ink">
            06 19 42 66 86
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-[16px] text-white transition-colors hover:bg-navy-dark xl:px-5"
          >
            Prendre rendez-vous
          </Link>
        </div>

        <div className="relative lg:hidden">
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="min-h-[44px] rounded-full bg-cream-dark px-5 text-[17px] font-semibold text-ink"
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? 'Fermer' : 'Menu'}
          </button>
          {isMenuOpen && (
            <ul
              id="menu-mobile"
              className="absolute right-0 top-14 w-[min(300px,calc(100vw-40px))] rounded-card bg-white p-2 shadow-card"
            >
              {MENU_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={current(item.href)}
                    className="block rounded-card px-4 py-3 text-lg text-ink hover:bg-cream-dark aria-[current]:font-bold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="tel:+33619426686" className="block rounded-card px-4 py-3 text-lg font-bold text-ink hover:bg-cream-dark">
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
