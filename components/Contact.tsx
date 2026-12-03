"use client";

import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import { profile } from "@/lib/data";

const CONTACT_LINES = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
  { icon: Linkedin, label: profile.linkedin, href: profile.linkedinUrl },
  { icon: Github, label: profile.github, href: profile.githubUrl },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n—\n${name}\n${fromEmail}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionShell id="contact" className="pb-24">
      <ScrollReveal>
        <EndpointHeader
          method="POST"
          path="/contact"
          title="Contact"
          description="Send a request — it opens in your email client, addressed to me."
        />
      </ScrollReveal>

      <div className="grid gap-8 md:grid-cols-[0.85fr,1.15fr]">
        <ScrollReveal delay={60}>
          <ul className="space-y-3">
            {CONTACT_LINES.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 rounded-md border border-line bg-panel/40 px-4 py-3 font-mono text-[13px] text-text/85 transition-colors hover:border-teal/40 hover:text-teal"
                >
                  <Icon size={15} className="shrink-0" />
                  <span className="truncate">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-line bg-panel/40 p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
              <span className="ml-2">request-body.json</span>
            </div>

            <div className="space-y-4">
              <Field
                label="name"
                id="name"
                value={name}
                onChange={setName}
                placeholder="Your name"
                required
              />
              <Field
                label="email"
                id="fromEmail"
                type="email"
                value={fromEmail}
                onChange={setFromEmail}
                placeholder="you@example.com"
                required
              />
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-[12px] text-muted"
                >
                  <span className="json-key">&quot;message&quot;</span>
                  <span className="json-punct">:</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you reaching out about?"
                  className="w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-teal/50"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber px-5 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              Send request
              <Send size={14} />
            </button>
          </form>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[12px] text-muted">
        <span className="json-key">&quot;{label}&quot;</span>
        <span className="json-punct">:</span>
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-teal/50"
      />
    </div>
  );
}
