'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const menuItems = [
    { href: '/qui-suis-je', label: 'Qui suis-je ?' },
    { href: '/pourquoi-ecrire-ses-memoires', label: 'Pourquoi ?' },
    { href: '/offrir-une-biographie', label: 'Pour qui ?' },
    { href: '/faire-ecrire-sa-biographie', label: 'Comment ?' },
    { href: '/tarif-biographe', label: 'Tarifs' },
    { href: '/avis', label: 'Avis' },
    { href: '/conseils', label: 'Conseils' },
    { href: '/contact', label: 'Contact', isButton: true },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-line">
        <div className="container mx-auto px-4 md:px-8 py-4 flex flex-row justify-between items-center">
          {/* Logo */}
          <a
            href="/"
            className="hover:opacity-80 transition-opacity flex items-center gap-3 shrink-0"
            onClick={closeMenu}
          >
            <Image
              src="/logo.png"
              alt="Delphine de Lapeyrière - Biographe"
              width={128}
              height={128}
              className="h-12 md:h-16 w-auto"
            />
            <span className="text-xl md:text-3xl lg:hidden xl:inline font-serif font-semibold text-ink whitespace-nowrap">
              Delphine, biographe
            </span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-baseline gap-4 xl:gap-6 2xl:gap-8 text-base 2xl:text-lg text-ink whitespace-nowrap">
            {menuItems.map((item) => (
              <li key={item.href}>
                {item.isButton ? (
                  <a
                    href={item.href}
                    className="px-6 py-3 bg-navy text-white font-bold leading-none rounded-full hover:bg-navy-dark transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <a
                    href={item.href}
                    className="hover:text-navy-dark transition-colors underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-ink hover:text-navy transition-colors focus:outline-none focus:ring-2 focus:ring-navy rounded"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={28} strokeWidth={2.5} />
            ) : (
              <Menu size={28} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-cream shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-line">
            <a
              href="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              onClick={closeMenu}
            >
              <Image
                src="/logo.png"
                alt="Delphine de Lapeyrière - Biographe"
                width={128}
                height={128}
                className="h-12 w-auto"
              />
              <span className="text-xl font-serif font-bold text-ink">
                Delphine, biographe
              </span>
            </a>
            <button
              onClick={closeMenu}
              className="p-2 text-ink hover:text-navy transition-colors focus:outline-none focus:ring-2 focus:ring-navy rounded"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={2.5} />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-6">
            <ul className="flex flex-col gap-2 px-4">
              {menuItems.map((item) => (
                <li key={item.href}>
                  {item.isButton ? (
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="block px-5 py-3 bg-navy text-white rounded-full hover:bg-navy-light transition-colors shadow-lg text-center font-semibold"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="block px-4 py-3 text-lg text-ink hover:text-navy-dark hover:bg-cream-dark rounded-lg transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}

