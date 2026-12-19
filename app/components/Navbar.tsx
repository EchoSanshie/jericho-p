"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const NAV_LINKS = ["home", "about", "projects", "skills", "contact"] as const;

type Theme = "light" | "dark";

/**
 * Reads the theme class applied to <html>. Using an external store keeps the
 * server snapshot stable for hydration while reacting to class changes made by
 * the inline theme script or the toggle button.
 */
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getThemeSnapshot = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";

const getThemeServerSnapshot = (): Theme => "dark";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  const isClickScrolling = useRef(false);
  const scrollLockTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const applyTheme = (nextTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      /* localStorage can be unavailable in private mode */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", nextTheme === "dark" ? "#08080A" : "#F7F4ED");
    }
  };

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (isClickScrolling.current) return;

      const sections = document.querySelectorAll<HTMLElement>("section[id]");
      const trigger = scrollY + Math.min(window.innerHeight * 0.34, 300);
      let current = sections[0]?.id ?? "home";

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (trigger >= top - 4) current = section.id;
      });

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) current = sections[sections.length - 1]?.id ?? current;

      setActiveSection(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      if (scrollLockTimeout.current) clearTimeout(scrollLockTimeout.current);
    };
  }, []);

  /* Lock the header open only while a mobile menu is expanded. */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleNavLinkClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement> | null, link: string) => {
      event?.preventDefault();

      setActiveSection(link);
      setIsOpen(false);
      isClickScrolling.current = true;

      window.requestAnimationFrame(() => {
        const target = document.getElementById(link);
        if (!target) return;

        const top = target.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top, behavior: "smooth" });
      });

      if (scrollLockTimeout.current) clearTimeout(scrollLockTimeout.current);
      scrollLockTimeout.current = setTimeout(() => {
        isClickScrolling.current = false;
      }, 1100);
    },
    [],
  );

  /* Let other components (hero CTAs) trigger nav-aware scrolling. */
  useEffect(() => {
    const onExternalClick = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) handleNavLinkClick(null, detail);
    };
    window.addEventListener("nav-click", onExternalClick);
    return () => window.removeEventListener("nav-click", onExternalClick);
  }, [handleNavLinkClick]);

  const toggleTheme = () => applyTheme(theme === "dark" ? "light" : "dark");

  return (
    <motion.header
      initial={{ y: -32, x: "-50%", opacity: 0 }}
      animate={{
        y: 0,
        x: "-50%",
        opacity: 1,
        borderRadius: isOpen ? "1.5rem" : "9999px",
      }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-1/2 top-3 sm:top-5 z-50 w-[calc(100%-1.5rem)] max-w-3xl px-3 py-2.5 md:px-5
        backdrop-blur-xl border accent-hairline overflow-hidden transition-[background-color,border-color,box-shadow] duration-500
        ${
          isScrolled || isOpen
            ? "bg-[var(--glass)] border-[var(--border-strong)] shadow-[var(--shadow-float)]"
            : "bg-[var(--glass)] border-[var(--border-color)] shadow-[var(--shadow-card)]"
        }`}
    >
      {/* Reading progress */}
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--brand-gold-light)] to-[var(--accent)]"
      />

      <nav className="flex items-center justify-between gap-3 px-1" aria-label="Primary">
        <a
          href="#home"
          onClick={(event) => handleNavLinkClick(event, "home")}
          className="group flex min-h-11 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          <span className="relative grid h-11 w-11 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--glass-background)] transition-colors duration-300 group-hover:border-[var(--accent)] sm:h-9 sm:w-9">
            <Image
              src="/Logo.webp"
              alt=""
              aria-hidden="true"
              width={208}
              height={208}
              loading="eager"
              className="icon-adaptive h-5 w-auto transition-transform duration-500 group-hover:scale-110"
            />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-tight text-[var(--foreground)]">
              Jericho James
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
              Front-end Dev
            </span>
          </span>
          <span className="sr-only">— back to top</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link;
            return (
              <li key={link} className="relative">
                <a
                  href={`#${link}`}
                  onClick={(event) => handleNavLinkClick(event, link)}
                  aria-current={active ? "true" : undefined}
                  className={`relative block rounded-full px-3 lg:px-3.5 py-2 text-[13px] font-medium capitalize tracking-wide transition-colors duration-300 ${
                    active
                      ? "text-[var(--accent-text)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--hover)]"
                  }`}
                >
                  {link}
                </a>

                {active && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="#contact"
            onClick={(event) => handleNavLinkClick(event, "contact")}
            className="btn-gold hidden lg:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold tracking-wide"
          >
            Let&apos;s talk
            <span aria-hidden="true" className="text-[11px]">
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "light"}
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--glass-background)] text-[var(--foreground)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] md:h-9 md:w-9"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
                transition={{ duration: 0.22 }}
                className="grid place-items-center"
              >
                {theme === "dark" ? (
                  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                ) : (
                  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.2" />
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] md:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 12 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 border-t border-[var(--border-color)] pt-3">
              {NAV_LINKS.map((link, index) => {
                const active = activeSection === link;
                return (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.25 }}
                  >
                    <a
                      href={`#${link}`}
                      onClick={(event) => handleNavLinkClick(event, link)}
                      aria-current={active ? "true" : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium capitalize transition-colors ${
                        active
                          ? "bg-[var(--accent-soft-bg)] text-[var(--accent-text)]"
                          : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {link}
                      <span className="font-mono text-[10px] tracking-widest opacity-60">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href="#contact"
                onClick={(event) => handleNavLinkClick(event, "contact")}
                className="btn-gold flex min-h-11 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-semibold"
              >
                Let&apos;s talk
              </a>
              <a
                href="/Resume/Jericho Panganiban CV.pdf"
                download="Jericho Panganiban CV.pdf"
                className="btn-ghost flex min-h-11 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-medium"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
