import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import { Analytics } from "@vercel/analytics/react";
import { siteGraph } from "@/lib/schema";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.biographedelphinedelapeyriere.fr"),
  title: {
    default: "Biographe familiale en Île-de-France | Delphine de Lapeyrière",
    template: "%s | Delphine de Lapeyrière",
  },
  description: "Écrivain biographe à Versailles et en région parisienne, j’écris le livre de votre vie : biographie familiale, récits de vie, mémoires.",
  authors: [{ name: "Delphine de Lapeyrière" }],
  creator: "Delphine de Lapeyrière",
  publisher: "Delphine de Lapeyrière",
  openGraph: {
    title: "Biographe familiale en Île-de-France | Delphine de Lapeyrière",
    description: "Confiez-moi vos souvenirs, j’écrirai le livre de votre vie. Biographe familiale à Versailles et en région parisienne.",
    url: "/",
    siteName: "Delphine de Lapeyrière, biographe familiale",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/delphine_first_page.jpg",
        width: 1280,
        height: 879,
        alt: "Delphine de Lapeyrière, biographe familiale",
      },
    ],
  },
  twitter: {
    // Titre, description et image sont repris de l'Open Graph de chaque page.
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Applique avant le premier affichage la taille de texte choisie lors d'une visite précédente.
const APPLY_SAVED_ZOOM = `try{var z=parseFloat(localStorage.getItem("user-font-zoom"));if(z)document.documentElement.style.fontSize=100*z+"%"}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_ZOOM }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }}
        />
      </head>
      <body
        className={`${serif.variable} ${sans.variable} font-sans antialiased text-navy-light overflow-x-hidden flex flex-col min-h-screen`}
      >
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <Analytics />
      </body>
    </html>
  );
}

