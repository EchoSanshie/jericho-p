import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const siteDescription =
  "Portfolio of Jericho James Panganiban — front-end web and Android mobile developer crafting responsive interfaces, modern UI/UX layouts, and digital art.";

const themeScript = `
(function() {
  var root = document.documentElement;
  try {
    var storedTheme = window.localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = storedTheme || (prefersDark ? 'dark' : 'light');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08080A' : '#F7F4ED');
  } catch (error) {}
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      root.classList.remove('theme-init');
    });
  });
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jericho James Panganiban",
  jobTitle: "Front-end Web & Mobile Developer",
  url: siteUrl,
  image: `${siteUrl}/my-photo.webp`,
  description: siteDescription,
  knowsAbout: [
    "Front-end web development",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Android development",
    "UI/UX design",
  ],
  sameAs: [
    "https://github.com/EchoSanshie",
    "https://www.linkedin.com/in/jericho-james-panganiban-370425390/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jericho James | Front-end Web & Mobile Developer",
  description: siteDescription,
  applicationName: "Jericho James Portfolio",
  category: "technology",
  keywords: [
    "Jericho James Panganiban",
    "front-end developer",
    "mobile developer",
    "React",
    "Next.js",
    "Android",
    "UI/UX",
    "portfolio",
  ],
  authors: [{ name: "Jericho James Panganiban", url: siteUrl }],
  creator: "Jericho James Panganiban",
  publisher: "Jericho James Panganiban",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Jericho James | Front-end Web & Mobile Developer",
    description: siteDescription,
    siteName: "Jericho James Portfolio",
    images: [
      {
        url: "/my-photo.webp",
        width: 500,
        height: 500,
        alt: "Portrait of Jericho James Panganiban",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Jericho James | Front-end Web & Mobile Developer",
    description: siteDescription,
    images: ["/my-photo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4ED" },
    { media: "(prefers-color-scheme: dark)", color: "#08080A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} theme-init h-full antialiased scroll-smooth`}
    >
      <head>
        <Script id="theme-script" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans">
        {children}
        <Footer />
      </body>
    </html>
  );
}
