"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const formatSrc = (src: string) => {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) {
    return src;
  }
  return `/${src}`;
};

export interface Certificate {
  id: string | number;
  title: string;
  institution: string;
  date: string;
  image: string;
}

interface CertificateGalleryProps {
  certificates: Certificate[];
}

export const CertificateGallery: React.FC<CertificateGalleryProps> = ({ certificates }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isModalOpen = selected !== null;

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") {
        setSelected((current) =>
          current === null ? current : (current + 1) % certificates.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === null
            ? current
            : (current - 1 + certificates.length) % certificates.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, certificates.length]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isModalOpen]);

  if (!certificates || certificates.length === 0) return null;

  return (
    <>
      <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 gap-5 sm:gap-6 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, index) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group flex h-full flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--card)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50"
          >
            {/* Certificate image — fully visible, contained, never cropped */}
            <div className="relative h-48 sm:h-56 bg-[var(--surface)] border-b border-[var(--border-color)]">
              <Image
                src={formatSrc(cert.image)}
                alt={cert.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-4 sm:p-6 transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-black/55 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f8e6a3]" aria-hidden="true" />
                Verified
              </span>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--border-color)] bg-[var(--surface)] text-[var(--accent-text)]">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                    <path d="M15 3v5h5" />
                    <path d="M9 14.5l1.8 1.8 3.6-3.8" />
                  </svg>
                </span>

                <div className="text-right">
                  <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-subtle)]">
                    Issued
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[var(--foreground)]">
                    {cert.date}
                  </p>
                </div>
              </div>

              <p className="mt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                Verified credential
              </p>
              <h3 className="mt-1.5 text-[15px] font-semibold tracking-tight text-[var(--foreground)] sm:text-base">
                {cert.title}
              </h3>
              <p className="mt-1 text-[12.5px] text-[var(--muted)]">
                {cert.institution}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
                  {String(index + 1).padStart(2, "0")} / {String(certificates.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-label={`View credential: ${cert.title}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[12px] font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  View credential
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={certificates[selected].title}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close certificate viewer"
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-xl text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
            >
              ×
            </button>

            {certificates.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected((current) =>
                    current === null
                      ? current
                      : (current - 1 + certificates.length) % certificates.length,
                  );
                }}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
            )}

            <div
              className="flex max-h-full flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="relative h-[74dvh] w-[min(92vw,1100px)] overflow-hidden rounded-lg border border-white/10"
                >
                  <Image
                    src={formatSrc(certificates[selected].image)}
                    alt={certificates[selected].title}
                    fill
                    sizes="92vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                {certificates[selected].title} · {certificates[selected].date}
              </p>
            </div>

            {certificates.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected((current) =>
                    current === null ? current : (current + 1) % certificates.length,
                  );
                }}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
