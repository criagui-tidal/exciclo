"use client";

import { useState, type FormEvent } from "react";

import type { Content } from "@/content";
import { hubspot } from "@/lib/site";

// Formulario propio, con el diseño del sitio, que envía a la API pública de
// formularios de HubSpot. No necesita token: basta con el portal y el GUID del
// formulario. El formulario en HubSpot debe tener exactamente estos campos
// (propiedades estándar de contacto); si falta uno, HubSpot rechaza el envío.

type Labels = Content["form"];
type Status = "idle" | "sending" | "success" | "error";

const FIELDS = [
  { name: "firstname", type: "text", autoComplete: "given-name", half: true },
  { name: "lastname", type: "text", autoComplete: "family-name", half: true },
  { name: "email", type: "email", autoComplete: "email", half: false },
  { name: "company", type: "text", autoComplete: "organization", half: true },
  {
    name: "jobtitle",
    type: "text",
    autoComplete: "organization-title",
    half: true,
  },
] as const;

const inputClasses =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-[16px] text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

// Cookie de seguimiento de HubSpot: solo existe si el sitio carga su script de
// tracking. Si está, une el envío con las visitas previas del contacto.
function hubspotUtk() {
  const match = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/);
  return match ? match[1] : undefined;
}

export default function ContactForm({ labels }: { labels: Labels }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Trampa para bots: un campo invisible que una persona nunca rellena.
    if (data.get("website")) return;

    setStatus("sending");

    const fields = [...FIELDS.map((f) => f.name), "message"]
      .map((name) => ({ name, value: String(data.get(name) ?? "").trim() }))
      .filter((field) => field.value !== "");

    try {
      if (!hubspot.formId) throw new Error("Falta el GUID del formulario");

      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${hubspot.portalId}/${hubspot.formId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields,
            context: {
              hutk: hubspotUtk(),
              pageUri: window.location.href,
              pageName: document.title,
            },
            legalConsentOptions: {
              consent: { consentToProcess: true, text: labels.consent },
            },
          }),
        },
      );

      if (!response.ok) throw new Error(`HubSpot respondió ${response.status}`);
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("[ContactForm]", error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-[24px] bg-surface p-8 text-ink sm:p-10"
      >
        <div className="font-display text-[26px] font-bold leading-tight">
          {labels.successTitle}
        </div>
        <p className="m-0 text-[17px] leading-relaxed text-body">
          {labels.successBody}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative flex flex-col gap-5 rounded-[24px] bg-surface p-7 text-ink shadow-[0_30px_70px_rgba(11,32,54,0.25)] sm:p-9"
    >
      <div className="font-display text-[24px] font-bold leading-tight">
        {labels.title}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <label
            key={field.name}
            className={`flex flex-col gap-1.5 ${field.half ? "" : "sm:col-span-2"}`}
          >
            <span className="text-[14px] font-semibold text-body">
              {labels.fields[field.name]}
              {field.name === "email" || field.name === "firstname" ? (
                <span className="text-accent" aria-hidden="true">
                  {" "}
                  *
                </span>
              ) : null}
            </span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.name === "email" || field.name === "firstname"}
              className={inputClasses}
            />
          </label>
        ))}

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-[14px] font-semibold text-body">
            {labels.fields.message}
          </span>
          <textarea
            name="message"
            rows={4}
            placeholder={labels.messagePlaceholder}
            className={`${inputClasses} resize-y`}
          />
        </label>
      </div>

      {/* Honeypot: fuera de pantalla y fuera del orden de tabulación. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <label className="flex items-start gap-3 text-[14px] leading-snug text-body">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
        />
        <span>{labels.consent}</span>
      </label>

      {status === "error" ? (
        <p role="alert" className="m-0 text-[15px] font-medium text-[#b42318]">
          {labels.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-7 text-[17px] font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "sending" ? labels.sending : labels.submit}
      </button>
    </form>
  );
}
