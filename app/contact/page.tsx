import Navigation from "@/components/Navigation";
import ContactCard from "@/components/ContactCard";
import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FaqSection, { type FaqItem } from "@/components/FaqSection";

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

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Le premier contact est-il payant ?",
    answer:
      "Non. Le premier échange est gratuit et sans engagement : vous m'expliquez votre projet et je réponds à vos questions.",
  },
  {
    question: "Comment se passe la première rencontre ?",
    answer:
      "Après un premier contact téléphonique, si vous habitez Paris ou sa proche banlieue, je vous propose une rencontre informelle autour d'un café. Si vous habitez plus loin, elle se fait en visio.",
  },
  {
    question: "Puis-je vous contacter pour un parent ?",
    answer:
      "Oui. Vous pouvez me contacter pour offrir une biographie à un parent ou à un grand-parent : nous en parlons d'abord ensemble, puis je le rencontre.",
  },
];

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

      <div className="mx-auto max-w-[1160px] px-5 py-14 md:px-8 md:py-20">
        <h1 className="mb-12 max-w-4xl font-serif text-[40px] font-medium leading-[1.08] text-ink md:text-[56px]">Contacter Delphine de Lapeyrière, biographe familiale</h1>
        <ContactCard />
      </div>
      <FaqSection title="Avant de me contacter" items={FAQ_ITEMS} />
    </>
  );
}