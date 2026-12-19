"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const EMAIL = "jerichojamespanganiban@gmail.com";
const MESSAGE_LIMIT = 1200;

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/EchoSanshie?tab=repositories",
    icon: "/ic_GitHub.webp",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jericho-james-panganiban-370425390/",
    icon: "/ic_LinkedIn.webp",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/echo.panganiban.24",
    icon: "/ic_Messenger.webp",
  },
];

const validateEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError("Please complete every required field.");
      return;
    }

    if (!validateEmail(email.trim())) {
      setFormError("That email address doesn't look right. Mind checking it?");
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `New Portfolio Message from ${name.trim()}`,
          from_name: "Portfolio Notification",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => setSubmitSuccess(false), 7000);
      } else {
        setFormError(
          result.message || "Something went wrong. Please try again later.",
        );
      }
    } catch {
      setFormError(
        "Network error. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setFormError(
        "Couldn't copy automatically — you can select the address manually.",
      );
    }
  };

  return (
    <section id="contact" className="section-shell relative">
      <div className="container-wide relative">
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            index="04"
            label="Establish connection"
            align="center"
            title={
              <>
                Have an idea?{" "}
                <span className="text-gold-gradient">
                  Let&apos;s build it well.
                </span>
              </>
            }
            lede="Share a little context about your project. Every message is read personally — expect a considered reply within two business days."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10 md:mt-14">
          <div className="accent-frame mx-auto max-w-6xl shadow-[var(--shadow-float)]">
            <div className="grid overflow-hidden rounded-[calc(clamp(1.35rem,2.6vw,2rem)-1px)] grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
              {/* ── Contact details ───────────────────────────── */}
              <aside className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--panel)] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--success)]">
                    <span className="status-dot" aria-hidden="true" />
                    Available for work
                  </span>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl">
                    Direct line
                  </h3>
                  <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[var(--muted)] sm:text-sm">
                    Prefer email? Reach out directly — no forms, no gatekeepers.
                  </p>

                  <div className="mt-5 flex flex-col gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-3 transition-colors duration-300 hover:border-[var(--accent)]/50 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="flex min-h-11 min-w-0 items-center gap-2.5 py-1 text-[12px] font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent-text)]"
                    >
                      <Image
                        src="/ic_Email.webp"
                        alt=""
                        aria-hidden="true"
                        width={90}
                        height={90}
                        className="icon-adaptive h-4 w-4 shrink-0 opacity-80"
                      />
                      <span className="truncate font-mono tracking-tight">
                        {EMAIL}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-[var(--border-color)] px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:self-auto"
                    >
                      {copied ? (
                        <>
                          <svg
                            className="h-3 w-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 12.75l6 6 9-13.5"
                            />
                          </svg>
                          Copied
                        </>
                      ) : (
                        "Copy"
                      )}
                    </button>
                  </div>

                  <dl className="mt-6 divide-y divide-[var(--border-color)] border-t border-[var(--border-color)] pt-2">
                    {[
                      {
                        icon: "clock",
                        term: "Response time",
                        detail: "Within 24–48 hours",
                      },
                      {
                        icon: "spark",
                        term: "Open to",
                        detail: "Front-end roles & Android development",
                      },
                    ].map((item) => (
                      <div
                        key={item.term}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <dt className="flex items-center gap-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-subtle)]">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-[var(--border-color)] bg-[var(--surface)] text-[var(--accent-text)]">
                            {item.icon === "clock" && (
                              <svg
                                className="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                aria-hidden="true"
                              >
                                <circle cx="12" cy="12" r="8.5" />
                                <path
                                  d="M12 7.5V12l3 1.8"
                                  strokeLinecap="round"
                                />
                              </svg>
                            )}
                            {item.icon === "spark" && (
                              <svg
                                className="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                aria-hidden="true"
                              >
                                <path
                                  d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                          {item.term}
                        </dt>
                        <dd className="pl-9 text-[12.5px] text-[var(--foreground)] sm:pl-0 sm:text-right">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7 flex items-center gap-2 border-t border-[var(--border-color)] pt-6">
                    {SOCIALS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent-soft-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <Image
                          src={social.icon}
                          alt=""
                          aria-hidden="true"
                          width={120}
                          height={120}
                          className="icon-adaptive h-4 w-4"
                        />
                      </a>
                    ))}
                    <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
                      Echo © 2026
                    </span>
                  </div>
                </div>
              </aside>

              {/* ── Form ──────────────────────────────────────── */}
              <div className="card-surface p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                    Project inquiry
                  </p>
                  <span className="rounded-full border border-[var(--border-color)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
                    ~ 2 min
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  Tell me about the build
                </h3>

                <form
                  onSubmit={handleContactSubmit}
                  className="mt-5 space-y-4 md:space-y-5"
                  noValidate
                >
                  <div aria-live="polite" className="space-y-2">
                    {formError && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--danger)]"
                      >
                        <svg
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path
                            d="M12 7.5v5M12 16.5h.01"
                            strokeLinecap="round"
                          />
                        </svg>
                        {formError}
                      </motion.p>
                    )}
                    {submitSuccess && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="status"
                        className="flex items-start gap-2 rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--success)]"
                      >
                        <svg
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" opacity="0.5" />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8 12.5l2.6 2.6L16 9.5"
                          />
                        </svg>
                        Message sent. Thank you — I&apos;ll reply within 24–48
                        hours.
                      </motion.p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="fullName" className="field-label">
                        Full name{" "}
                        <span className="req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="e.g., John Doe"
                        disabled={isSubmitting}
                        className="field"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="emailAddr" className="field-label">
                        Email address{" "}
                        <span className="req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="emailAddr"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@domain.com"
                        disabled={isSubmitting}
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <label htmlFor="msgText" className="field-label">
                        Project details{" "}
                        <span className="req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span className="font-mono text-[9.5px] tracking-wide text-[var(--muted-subtle)]">
                        {message.length}/{MESSAGE_LIMIT}
                      </span>
                    </div>
                    <textarea
                      id="msgText"
                      name="message"
                      value={message}
                      onChange={(event) =>
                        setMessage(event.target.value.slice(0, MESSAGE_LIMIT))
                      }
                      placeholder="Goals, scope, timeline, links — anything that helps me understand the project."
                      rows={5}
                      required
                      maxLength={MESSAGE_LIMIT}
                      disabled={isSubmitting}
                      className="field resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--panel)] px-3.5 py-2.5">
                    <svg
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <rect x="4.5" y="10" width="15" height="10" rx="2.5" />
                      <path d="M8.5 10V7.5a3.5 3.5 0 017 0V10" />
                    </svg>
                    <p className="text-[11px] leading-relaxed text-[var(--muted)]">
                      Sent securely over HTTPS. Your details are only used to
                      reply to this inquiry — never shared or stored on this
                      site.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="9"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            opacity="0.25"
                          />
                          <path
                            d="M21 12a9 9 0 00-9-9"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <span aria-hidden="true" className="text-sm">
                          →
                        </span>
                      </>
                    )}
                  </button>

                  <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
                    Or email directly · replies within 48h
                  </p>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
