import Image from "next/image";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/EchoSanshie?tab=repositories", icon: "/ic_GitHub.webp" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jericho-james-panganiban-370425390/",
    icon: "/ic_LinkedIn.webp",
  },
  { label: "Facebook", href: "https://www.facebook.com/echo.panganiban.24", icon: "/ic_Messenger.webp" },
];

const Footer = () => {
  return (
    <footer className="relative w-full border-t border-[var(--border-color)] bg-[var(--band)]">
      <div className="container-wide py-10 md:py-14">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 md:grid-cols-[1.5fr_0.8fr_0.9fr] md:gap-8">
          {/* Brand */}
          <div className="min-w-0">
            <a
              href="#home"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--band)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--glass-background)] sm:h-9 sm:w-9">
                <Image
                  src="/Logo.webp"
                  alt=""
                  aria-hidden="true"
                  width={208}
                  height={208}
                  className="icon-adaptive h-5 w-auto"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                  Jericho James
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                  Front-end Developer
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-[var(--muted)]">
              Building responsive, accessible web interfaces with a designer&apos;s
              eye and an engineer&apos;s discipline.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>

          {/* Sitemap */}
          <nav aria-label="Footer" className="min-w-0">
            <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
              Sitemap
            </p>
            <ul className="mt-2 space-y-0.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline inline-flex min-h-11 min-w-11 items-center text-[12.5px] font-medium text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
              Connect
            </p>
            <ul className="mt-2 space-y-0.5">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      aria-hidden="true"
                      width={120}
                      height={120}
                      className="icon-adaptive h-3.5 w-3.5 opacity-75 transition-opacity group-hover:opacity-100"
                    />
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:jerichojamespanganiban@gmail.com"
                  className="inline-flex min-h-11 items-center gap-2 text-[12.5px] font-medium text-[var(--muted)] transition-colors duration-300 hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Image
                    src="/ic_Email.webp"
                    alt=""
                    aria-hidden="true"
                    width={90}
                    height={90}
                    className="icon-adaptive h-3.5 w-3.5 opacity-75"
                  />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-color)] pt-6 sm:flex-row">
          <p className="text-center font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted-subtle)] sm:text-left">
            © 2026 Jericho James Panganiban · All rights reserved
          </p>

          <a
            href="#home"
            className="group inline-flex min-h-11 items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Back to top
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-full border border-[var(--border-color)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
