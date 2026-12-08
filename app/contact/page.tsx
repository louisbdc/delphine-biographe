import Navigation from "@/components/Navigation";
import ContactCard from "@/components/ContactCard";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: { absolute: "Contacter Delphine de Lapeyrière, biographe familiale" },
  description: "Première discussion gratuite et sans engagement. Biographe à Versailles et en région parisienne, je peux me déplacer plus loin sur demande.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contactez Delphine, biographe familiale",
    description: "Premier contact gratuit et sans engagement. Biographe à Versailles et en région parisienne.",
    url: "/contact",
    type: "website",
    images: [{ url: "/delphine_first_page.jpg", width: 1280, height: 879, alt: "Delphine de Lapeyrière, biographe familiale" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contactez Delphine, biographe familiale",
    description: "Premier contact gratuit et sans engagement.",
    images: ["/delphine_first_page.jpg"],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: "https://www.biographedelphinedelapeyriere.fr/contact",
  name: "Contact",
  inLanguage: "fr-FR",
  about: { "@id": "https://www.biographedelphinedelapeyriere.fr/#business" },
  mainEntity: { "@id": "https://www.biographedelphinedelapeyriere.fr/#person" },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />
      <Navigation />

      <div className="min-h-screen bg-cream flex items-center justify-center py-24 px-4 sm:px-6">

        {/* CONTENEUR PRINCIPAL : Plus large (max-w-6xl) pour donner de l'espace */}
        <h1 className="sr-only">Contacter Delphine de Lapeyrière, biographe familiale</h1>
        <ContactCard className="w-full max-w-6xl min-h-[700px]" />
      </div>
    </>
  );
}