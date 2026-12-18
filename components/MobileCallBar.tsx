"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Apparaît une fois le haut de page dépassé, pour ne pas doubler le bouton du hero.
const SHOW_AFTER_PX = 480;

export default function MobileCallBar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sur la page contact, le formulaire et le numéro sont déjà à l'écran.
  if (pathname === "/contact") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 bg-cream px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-1px_2px_rgb(34_48_63/0.06),0_-6px_16px_rgb(34_48_63/0.08)] transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <a
        href="tel:+33619426686"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-14 flex-1 items-center justify-center rounded-full bg-cream-dark text-lg font-bold text-ink"
      >
        Appeler
      </a>
      <a
        href="/contact"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-14 flex-[1.5] items-center justify-center rounded-full bg-navy px-4 text-lg font-bold text-white hover:bg-navy-dark"
      >
        Prendre rendez-vous
      </a>
    </div>
  );
}
