"use client";

import { FormEvent, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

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
  "w-full rounded-[10px] border-[1.5px] border-[#B9C3C9] bg-white px-4 py-3.5 text-lg text-ink focus:border-navy focus:outline focus:outline-[3px] focus:outline-offset-1 focus:outline-navy";
const labelClass = "mb-2 block font-semibold text-ink";

export default function ContactCard({ className = "", title = "Prendre rendez-vous", headingLevel = "h2" }: ContactCardProps) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const Heading = headingLevel;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    setStatus("loading");
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, { publicKey: PUBLIC_KEY }).then(
      () => {
        setStatus("success");
        form.current?.reset();
      },
      (error) => {
        console.error("Envoi du formulaire impossible", error?.text);
        setStatus("error");
      },
    );
  };

  return (
    <div className={`grid items-start gap-10 md:grid-cols-[1.05fr_1fr] md:gap-[72px] ${className}`}>
      <div>
        <Heading className="mb-6 font-serif text-[34px] font-medium leading-[1.12] text-ink md:text-[44px]">{title}</Heading>
        <p className="mb-8">
          Je navigue{" "}
          <a href="/biographe-versailles-yvelines" className="text-navy-dark underline underline-offset-4 hover:text-ink">à Versailles et dans les Yvelines</a>,{" "}
          <a href="/biographe-paris" className="text-navy-dark underline underline-offset-4 hover:text-ink">à Paris et dans les Hauts-de-Seine</a>,
          mais je peux me déplacer plus loin sur demande. N&apos;hésitez pas à me contacter pour une première discussion sans engagement.
        </p>
        <p className="mb-1 text-[17px] text-navy-light">Par téléphone</p>
        <a href="tel:+33619426686" className="font-serif text-[34px] font-medium text-ink">
          06 19 42 66 86
        </a>
        <p className="mb-1 mt-6 text-[17px] text-navy-light">Par e-mail</p>
        <a
          href="mailto:delphine.biographe@gmail.com"
          className="break-all text-xl text-navy-dark underline underline-offset-4 hover:text-ink"
        >
          delphine.biographe@gmail.com
        </a>
      </div>

      <form ref={form} onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-[20px] bg-white p-6 shadow-lg md:p-10">
        <div>
          <label htmlFor="user_name" className={labelClass}>Votre nom</label>
          <input type="text" name="user_name" id="user_name" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="user_email" className={labelClass}>Votre e-mail</label>
          <input type="email" name="user_email" id="user_email" autoComplete="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>
            Votre projet <span className="font-normal text-navy-light">(facultatif)</span>
          </label>
          <textarea name="message" id="message" rows={3} className={`${inputClass} resize-y`} />
        </div>
        <div>
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-80">
            {status === "loading" ? "Envoi en cours…" : "Envoyer ma demande"}
          </button>
          <p role="status" className="mt-4 text-lg">
            {status === "success" && <span className="text-ink">Merci, votre demande est bien envoyée. Je vous recontacte rapidement.</span>}
            {status === "error" && (
              <span className="text-[#9B2C2C]">
                L&apos;envoi n&apos;a pas fonctionné. Appelez-moi au 06 19 42 66 86 ou écrivez à delphine.biographe@gmail.com.
              </span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
