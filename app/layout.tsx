import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import { MapPin } from "lucide-react";
import "./globals.css";
import AccessibilityControls from "@/components/AccessibilityControls";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { siteGraph } from "@/lib/schema";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.biographedelphinedelapeyriere.fr"),
  title: {
    default: "Biographe familiale à Versailles et Paris | Delphine de Lapeyrière",
    template: "%s | Delphine de Lapeyrière",
  },
  description: "Écrivain biographe à Versailles et en région parisienne, j'écris le livre de votre vie : biographie familiale, récits de vie, mémoires.",
  authors: [{ name: "Delphine de Lapeyrière" }],
  creator: "Delphine de Lapeyrière",
  publisher: "Delphine de Lapeyrière",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Biographe familiale à Versailles | Delphine de Lapeyrière",
    description: "Confiez-moi vos souvenirs, j'écrirai le livre de votre vie. Biographe familiale à Versailles et en région parisienne.",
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
    card: "summary_large_image",
    title: "Biographe familiale à Versailles | Delphine de Lapeyrière",
    description: "Biographe familiale. Je transforme vos souvenirs en un livre transmis aux générations futures.",
    images: ["/delphine_first_page.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }}
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Material Symbols : seules les icônes listées dans icon_names sont chargées. Toute nouvelle icône doit y être ajoutée (ordre alphabétique). */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back,arrow_forward,auto_stories,card_giftcard,check_circle,child_care,close,diversity_3,edit_note,edit_square,euro,face_4,format_quote,groups,handshake,healing,hiking,history,history_edu,location_on,menu_book,payments,print,public,question_mark,schedule,school,sentiment_dissatisfied,timer,train&display=block"
        />
      </head>
      <body
        className={`${playfair.variable} ${lato.variable} ${dancingScript.variable} font-sans antialiased text-navy-light overflow-x-hidden flex flex-col min-h-screen`}
      >
        {/* Accessibility & Top Bar */}
        <div className="bg-cream-dark text-navy-light border-b border-line py-1 px-4 flex justify-between items-center text-base">
          <span className="hidden lg:inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Basée en région parisienne, je me déplace dans toute la France
          </span>
          <a href="tel:+33619426686" className="font-semibold py-3 hover:text-navy-dark transition-colors">06 19 42 66 86</a>
          <AccessibilityControls />
        </div>
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

