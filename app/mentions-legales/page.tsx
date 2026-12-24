import Navigation from "@/components/Navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales, éditeur du site, hébergement et protection des données personnelles.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <>
      <Navigation />
      <div className="section-intro">
        <div className="wrap-read">
          <h1 className="h1 mb-8">
            Mentions légales
          </h1>

          <div className="bg-white rounded-card shadow-card p-8 md:p-12 space-y-8 text-base-lg">
            {/* Éditeur du site */}
            <section>
              <h2 className="h3 mb-4">
                1. Éditeur du site
              </h2>
              <div className="space-y-2 text-navy-light">
                <p>
                  <strong>Nom :</strong> Delphine de Lapeyrière
                </p>
                <p>
                  <strong>Statut :</strong> Entrepreneur individuel
                </p>
                <p>
                  <strong>SIREN :</strong> 831 925 516
                </p>
                <p>
                  <strong>Siège social :</strong>{" "}
                  Saint-Cyr-l’École (78210)
                </p>
                <p>
                  <strong>TVA :</strong> TVA non applicable, art. 293 B du CGI
                </p>
                <p>
                  <strong>Email :</strong>{" "}
                  <a
                    href="mailto:delphine.biographe@gmail.com"
                    className="link"
                  >
                    delphine.biographe@gmail.com
                  </a>
                </p>
                <p>
                  <strong>Téléphone :</strong> 06 19 42 66 86
                </p>
              </div>
            </section>

            {/* Hébergement */}
            <section>
              <h2 className="h3 mb-4">
                2. Hébergement
              </h2>
              <p className="text-navy-light">
                Ce site est hébergé par <strong>Vercel Inc.</strong><br />
                Adresse : 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
                (Le nom de domaine est géré par IONOS)
              </p>
            </section>

            {/* Propriété intellectuelle */}
            <section>
              <h2 className="h3 mb-4">
                3. Propriété intellectuelle
              </h2>
              <p className="text-navy-light mb-4">
                L’ensemble de ce site relève de la législation française et
                internationale sur le droit d’auteur et la propriété
                intellectuelle. Tous les droits de reproduction sont réservés,
                y compris pour les documents téléchargeables et les
                représentations iconographiques et photographiques.
              </p>
              <p className="text-navy-light">
                La reproduction de tout ou partie de ce site sur un support
                électronique ou autre est formellement interdite sauf
                autorisation expresse de l’éditeur.
              </p>
            </section>

            {/* Protection des données personnelles */}
            <section>
              <h2 className="h3 mb-4">
                4. Protection des données personnelles
              </h2>
              <p className="text-navy-light mb-4">
                Conformément à la loi «&nbsp;Informatique et Libertés&nbsp;» du 6 janvier
                1978 modifiée et au Règlement Général sur la Protection des
                Données (RGPD), vous disposez d’un droit d’accès, de
                rectification, de suppression et d’opposition aux données
                personnelles vous concernant.
              </p>
              <p className="text-navy-light mb-4">
                Le formulaire de contact recueille votre nom, votre e-mail et, si
                vous les indiquez, votre téléphone et votre projet. Ces données sont
                utilisées uniquement pour répondre à votre demande.
              </p>
              <p className="text-navy-light mb-4">
                Votre message est acheminé par le service EmailJS, dont les serveurs se
                trouvent aux États-Unis, puis me parvient par e-mail.
                Si vous préférez ne pas utiliser ce formulaire, vous pouvez téléphoner
                au 06&nbsp;19&nbsp;42&nbsp;66&nbsp;86.
              </p>
              <p className="text-navy-light mb-4">
                Pour exercer ces droits, vous pouvez nous contacter à l’adresse
                suivante&nbsp;:{" "}
                <a
                  href="mailto:delphine.biographe@gmail.com"
                  className="link"
                >
                  delphine.biographe@gmail.com
                </a>
              </p>
              <p className="text-navy-light">
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez
                adresser une réclamation à la{" "}
                <a href="https://www.cnil.fr/fr/plaintes" className="link">CNIL</a>.
              </p>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="h3 mb-4">
                5. Cookies
              </h2>
              <p className="text-navy-light">
                Ce site ne dépose aucun cookie. La fréquentation est mesurée par
                Vercel Web Analytics, qui fonctionne sans cookie. Si vous modifiez la
                taille du texte, ce choix est conservé dans votre navigateur et n’est
                transmis à personne.
              </p>
            </section>

            {/* Responsabilité */}
            <section>
              <h2 className="h3 mb-4">
                6. Responsabilité
              </h2>
              <p className="text-navy-light mb-4">
                L’éditeur du site s’efforce d’assurer l’exactitude et la mise à
                jour des informations diffusées sur ce site, dont elle se
                réserve le droit de corriger, à tout moment et sans préavis, le
                contenu.
              </p>
              <p className="text-navy-light">
                Toutefois, l’éditeur ne peut garantir l’exactitude, la
                précision ou l’exhaustivité des informations mises à disposition
                sur ce site. En conséquence, l’éditeur décline toute
                responsabilité pour tout dommage résultant d’une imprécision ou
                d’une omission, ou d’un dommage résultant d’une intrusion ou
                d’une manipulation frauduleuse par un tiers du site.
              </p>
            </section>

            {/* Droit applicable */}
            <section>
              <h2 className="h3 mb-4">
                7. Droit applicable
              </h2>
              <p className="text-navy-light">
                Les présentes mentions légales sont régies par le droit français.
                En cas de litige et à défaut d’accord amiable, le litige sera
                porté devant les tribunaux français conformément aux règles de
                compétence en vigueur.
              </p>
            </section>

            {/* Contact */}
            <section className="pt-6">
              <p className="text-navy-light">
                Pour toute question concernant ces mentions légales, vous pouvez
                nous contacter à l’adresse&nbsp;:{" "}
                <a
                  href="mailto:delphine.biographe@gmail.com"
                  className="link"
                >
                  delphine.biographe@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

