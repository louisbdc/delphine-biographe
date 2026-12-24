"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

interface ContactCardProps {
  className?: string;
  title?: string;
  headingLevel?: "h2" | "h3";
}

type FormStatus = "idle" | "loading" | "success" | "error";

// Identifiants publics EmailJS (clé publique, pas un secret).
const SERVICE_ID = "service_i1jg6u1";
const TEMPLATE_ID = "template_n44gsya";
const PUBLIC_KEY = "zbh12J84qvbou5Jgj";

const inputClass =
  "w-full rounded-field border-[1.5px] border-[#B9C3C9] bg-white px-4 py-3.5 text-lg text-ink focus:border-navy focus:outline focus:outline-[3px] focus:outline-offset-1 focus:outline-navy";
const labelClass = "mb-2 block font-semibold text-ink";

export default function ContactCard({ className = "", title = "Prendre rendez-vous", headingLevel = "h2" }: ContactCardProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const Heading = headingLevel;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Champ piège rempli : probablement un robot. L'erreur affichée donne le téléphone, au cas où ce serait une personne.
    if (fields.website) {
      setStatus("error");
      return;
    }
    const phone = fields.user_phone.trim();
    const params = {
      user_name: fields.user_name,
      user_email: fields.user_email,
      user_phone: phone,
      // Le téléphone est aussi écrit dans le message : il arrive même si le modèle EmailJS n'a pas de champ dédié.
      message: phone ? `Téléphone : ${phone}\n\n${fields.message}` : fields.message,
    };
    setStatus("loading");
    // Chargé à l'envoi : EmailJS lit localStorage dès l'import, ce qui ferait planter la page si le stockage est bloqué.
    import("@emailjs/browser")
      .then(({ default: emailjs }) => emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY }))
      .then(
        () => {
          setStatus("success");
          form.reset();
        },
        (error) => {
          console.error("Envoi du formulaire impossible", error?.text ?? error);
          setStatus("error");
        },
      );
  };

  return (
    <div className={`grid items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-[72px] ${className}`}>
      <div>
        <Heading className="mb-6 h2">{title}</Heading>
        <p className="mb-4">
          Je navigue{" "}
          <a href="/biographe-versailles-yvelines" className="link">à Versailles et dans les Yvelines</a>,{" "}
          <a href="/biographe-paris" className="link">à Paris et dans les Hauts-de-Seine</a>,
          mais je peux me déplacer plus loin sur demande. N’hésitez pas à me contacter pour une première discussion sans
          engagement.
        </p>
        <p className="mb-6">
          Nous nous parlons d’abord au téléphone, puis nous faisons connaissance autour d’un café ou en visio.
        </p>
        <div className="flex items-center gap-5 max-[359px]:gap-3">
          <Image
            src="/delphine_first_page.jpg"
            alt="Delphine de Lapeyrière"
            width={176}
            height={176}
            sizes="88px"
            className="h-[88px] w-[88px] max-[359px]:h-14 max-[359px]:w-14 rounded-full object-cover"
          />
          <div>
            <p className="text-[17px] text-navy-light">Par téléphone</p>
            <a href="tel:+33619426686" className="whitespace-nowrap font-serif text-[1.8rem] font-medium text-ink">
              06 19 42 66 86
            </a>
          </div>
        </div>
        <p className="mb-1 mt-6 text-[17px] text-navy-light">Par e-mail</p>
        <a
          href="mailto:delphine.biographe@gmail.com"
          className="break-all text-xl link"
        >
          delphine.biographe@gmail.com
        </a>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-card bg-white p-6 shadow-card md:p-10">
        <div>
          <label htmlFor="user_name" className={labelClass}>Votre nom</label>
          <input type="text" name="user_name" id="user_name" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="user_email" className={labelClass}>Votre e-mail</label>
          <input type="email" name="user_email" id="user_email" autoComplete="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="user_phone" className={labelClass}>
            Votre téléphone <span className="font-normal text-navy-light">(facultatif, pour être rappelé)</span>
          </label>
          <input type="tel" name="user_phone" id="user_phone" autoComplete="tel" className={inputClass} />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Ne pas remplir</label>
          <input type="text" name="website" id="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>
            Votre projet <span className="font-normal text-navy-light">(facultatif)</span>
          </label>
          <textarea name="message" id="message" rows={2} className={`${inputClass} resize-y`} />
        </div>
        <p className="text-base text-navy-light">
          Vos coordonnées servent uniquement à vous répondre.{" "}
          <a href="/mentions-legales" className="link">Protection de vos données</a>
        </p>
        <div>
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full px-6 sm:w-auto sm:px-10 disabled:cursor-wait disabled:opacity-80">
            {status === "loading" ? "Envoi en cours…" : "Envoyer ma demande"}
          </button>
          <p role="status" className="mt-4 text-lg empty:mt-0">
            {status === "success" && <span className="text-ink">Merci, votre demande a bien été envoyée. Je vous répondrai rapidement.</span>}
            {status === "error" && (
              <span className="text-[#9B2C2C]">
                Votre demande n’a pas pu être envoyée. Vous pouvez m’appeler au 06 19 42 66 86 ou m’écrire à delphine.biographe@gmail.com.
              </span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
