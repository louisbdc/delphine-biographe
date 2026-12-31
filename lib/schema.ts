// Graphe JSON-LD commun à toutes les pages (rendu dans app/layout.tsx) : les @id #person,
// #business et #website sont ainsi résolubles depuis chaque page qui y fait référence.
// Adresse volontairement sans code postal ni coordonnées : activité sans local (zone desservie),
// adresse exacte non tranchée (voir docs/questions-delphine.md).
export const SITE_URL = "https://www.biographedelphinedelapeyriere.fr";

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Delphine de Lapeyrière, biographe familiale",
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Delphine de Lapeyrière",
      jobTitle: "Biographe familiale",
      description:
        "Biographe familiale. Après une vie de femme de marin, j’ai suivi la formation \"Plume Académie\" d’Anne-Sylvie Pinel pour me consacrer à l’écriture des récits de vie et des mémoires familiales.",
      image: `${SITE_URL}/Delphine.jpg`,
      url: `${SITE_URL}/qui-suis-je`,
      worksFor: { "@id": `${SITE_URL}/#business` },
      knowsAbout: [
        "Biographie familiale",
        "Récit de vie",
        "Mémoires",
        "Écriture biographique",
        "Transmission générationnelle",
        "Histoire familiale",
      ],
      knowsLanguage: ["fr"],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Plume Académie",
        url: "https://plume-academie.com/",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Delphine de Lapeyrière, biographe familiale",
      alternateName: "Delphine, biographe",
      image: `${SITE_URL}/delphine_first_page.jpg`,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Biographe familiale à Versailles et en région parisienne. J’écris le livre de votre vie : récits de vie, mémoires, transmission. Entretiens à domicile ou en visio.",
      url: `${SITE_URL}/`,
      telephone: "+33619426686",
      email: "delphine.biographe@gmail.com",
      priceRange: "55 € de l’heure",
      founder: { "@id": `${SITE_URL}/#person` },
      identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "831925516" },
      address: {
        "@type": "PostalAddress",
        addressRegion: "Île-de-France",
        addressCountry: "FR",
      },
      areaServed: [
        { "@type": "City", name: "Versailles" },
        { "@type": "AdministrativeArea", name: "Yvelines" },
        { "@type": "City", name: "Paris" },
        { "@type": "AdministrativeArea", name: "Hauts-de-Seine" },
        { "@type": "Country", name: "France" },
      ],
      knowsLanguage: ["fr"],
    },
  ],
};
