"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileID";
import ImageCarousel, { CarouselItem } from "./components/ImageCarousel";
import { ProjectGallery, Project } from "./components/ProjectGallery";
import { Skill } from "./components/SkillCarousel";
import { CertificateGallery, Certificate } from "./components/CertificateGallery";
import FeaturePanel from "./components/FeaturePanel";
import Reveal from "./components/Reveal";
import SectionHeading from "./components/SectionHeading";
import SkillShowcase from "./components/SkillShowcase";
import ContactSection from "./components/ContactSection";
import type { CarouselHandle } from "./components/carouselControls";

const STATS = [
  { value: "4", suffix: "+", label: "Completed projects" },
  { value: "10", suffix: "+", label: "Digital designs" },
  { value: "2", suffix: "+", label: "Craft tracks" },
  { value: "5", suffix: "", label: "Certifications" },
];

const PRINCIPLES = [
  {
    title: "Semantic first",
    detail: "Accessible markup, keyboard-friendly interactions, and layouts that hold up on any screen.",
  },
  {
    title: "Performance aware",
    detail: "Lean components, sensible bundle choices, and animation that never fights the content.",
  },
  {
    title: "Detail driven",
    detail: "Consistent spacing, deliberate type, and micro-interactions that feel considered.",
  },
];

const MY_PROJECTS: CarouselItem[] = [
  {
    id: 1,
    image: "Alloc Logo.webp",
    name: "Alloc Application",
    description:
      "Alloc is a mobile e-wallet that automatically distributes funds and helps users track their finances.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Alloc Applicatoin.webp",
    },
  },
  {
    id: 2,
    image: "Tailwind Article.webp",
    name: "Web Tailwind Article",
    description:
      "A simple web article built for learning basic fundamentals of Tailwind CSS.",
    exploreMedia: {
      type: "video",
      src: "/Video Resources/Tailwind CSS Article.mp4",
    },
  },
  {
    id: 3,
    image: "Age Checker.webp",
    name: "Simple Age Checker",
    description:
      "Compare and checks the age gap of your favorite artist to google.",
    exploreMedia: {
      type: "video",
      src: "/Video Resources/Simple Age Checker.mp4",
    },
  },
  {
    id: 4,
    image: "MemoryExe.webp",
    name: "Memory Exe",
    description:
      "Players flip cards to find matching pairs using memory and concentration.",
    exploreMedia: {
      type: "video",
      src: "/Video Resources/Memory Exe.mp4",
    },
  },
];

const MY_DESIGNS: CarouselItem[] = [
  {
    id: 1,
    image: "Vogue.webp",
    name: "Vogue Editorial",
    description:
      "Minimalist layout balancing soft photography with modern, clean spacing.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Vogue Editorial.webp",
    },
  },
  {
    id: 2,
    image: "Business Flyer.webp",
    name: "Business Flyer",
    description:
      "High-energy promotional layout designed for retail impact and brand visibility.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Business_Flyer.webp",
    },
  },
  {
    id: 3,
    image: "Mecha Uprising.webp",
    name: "Mecha Uprising",
    description:
      "Action-oriented composition using scale and motion to capture film energy.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Mecha_Uprising.webp",
    },
  },
  {
    id: 4,
    image: "Godzilla.webp",
    name: "Shadow of the Beast",
    description:
      "Atmospheric silhouette design focused on scale and cinematic tension.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Shadow of the Beast.webp",
    },
  },
  {
    id: 5,
    image: "Kill Bill.webp",
    name: "Vengeance Silhouette",
    description:
      "High-contrast graphic focusing on sharp silhouettes and iconic color schemes.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Vengeance Silhouette.webp",
    },
  },
  {
    id: 6,
    image: "Avatar.webp",
    name: "Elemental Type",
    description:
      "A layered layout merging symbolic art with atmospheric typography.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Elemental Type.webp",
    },
  },
  {
    id: 7,
    image: "Nature.webp",
    name: "Terra Vision",
    description:
      "Vibrant illustrative design promoting sustainability through rich, organic feel.",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Terra Vision.webp",
    },
  },
];

const FRONTEND_SKILLS: Skill[] = [
  { name: "HTML", image: "ic_HTML.webp" },
  { name: "CSS", image: "ic_CSS.webp" },
  { name: "JavaScript", image: "ic_JavaScript.webp" },
  { name: "TypeScript", image: "ic_TypeScript.webp" },
  { name: "React", image: "ic_React.webp" },
  { name: "Tailwind", image: "ic_Tailwind.webp" },
  { name: "Bootstrap", image: "ic_Bootstrap.webp" },
  { name: "Next.js", image: "ic_NextJS.webp" },
];

const MOBILE_SKILLS: Skill[] = [
  { name: "XML", image: "ic_XML.webp" },
  { name: "Java", image: "ic_Java.webp" },
  { name: "SQLite", image: "ic_SQLite.webp" },
  { name: "Android Studio", image: "ic_Android.webp" },
  { name: "Material Design 3", image: "ic_Material.webp" },
];

const DESIGN_SKILLS: Skill[] = [
  { name: "Canva", image: "ic_Canva.webp" },
  { name: "Figma", image: "ic_Figma.webp" },
  { name: "Blender", image: "ic_Blender.webp" },
  { name: "CapCut", image: "ic_Capcut.webp" },
];

const MISC_SKILLS: Skill[] = [
  { name: "Python", image: "ic_Python.webp" },
  { name: "C", image: "ic_C.webp" },
  { name: "C#", image: "ic_CSharp.webp" },
  { name: "SQL", image: "ic_SQL.webp" },
  { name: "MongoDB", image: "ic_MongoDB.webp" },
];

const MY_UIUX: Project[] = [
  {
    id: 1,
    name: "Web Portfolio",
    description:
      "A modern and responsive web portfolio designed to showcase my projects, technical skills, and creative work. Featuring smooth animations, interactive elements, and a clean user interface, it provides visitors with an engaging experience.",
    image: "Portfolio.webp",
    exploreMedia: {
      type: "url",
      src: "https://www.figma.com/proto/VCGbAnupCtF5YRAQ2jykTb/Portfolio?node-id=120-189&starting-point-node-id=120%3A189&t=Adyia7vi5ptkqP1L-1",
    },
  },
  {
    id: 2,
    name: "Valorant Mobile Concept (Professional)",
    description:
      "A mobile adaptation concept of Valorant, designed to translate the game's iconic interface and visual identity into a touch-friendly experience. The design reimagines agent selection, navigation, and player information while maintaining the competitive and futuristic aesthetic of the original game.",
    image: "Valorant.webp",
    exploreMedia: {
      type: "image",
      src: "/Image Resources/Valorant_Mobile.webp",
    },
  },
];

const MY_VIDEOS: Project[] = [
  {
    id: 1,
    name: "Instrumental Drama",
    description:
      "An instrumental video cover expressing regret, misunderstanding, and reflection. It uses emotive visuals to convey lingering feelings of disconnect and the quiet longing to reconnect after a fractured moment.",
    image: "Drama.webp",
    exploreMedia: {
      type: "video",
      src: "/Video Resources/Instrumental Drama.mp4",
    },
  },
  {
    id: 2,
    name: "Music Cinematic Cover",
    description:
      "A cinematic shoot paired with music covers that explores modern societal issues through expressive visuals and sound, highlighting real-world themes and emotional perspectives.",
    image: "Cinematic.webp",
    exploreMedia: {
      type: "video",
      src: "/Video Resources/Music Cinematic Cover.mp4",
    },
  },
];

const MY_CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "Java Fundamentals",
    institution: "STI College Lipa",
    date: "June 19, 2024",
    image: "Java Certificate.webp",
  },
  {
    id: 2,
    title: "Intro to SAP S/4HANA using Global Bike - Part II",
    institution: "STI College, Philippines",
    date: "December 12, 2025",
    image: "/Image Resources/SAP II Certificate.webp",
  },
  {
    id: 3,
    title: "Responsive Web Design",
    institution: "freeCodeCamp",
    date: "May 29, 2026",
    image: "freeCodeCamp Certificate.webp",
  },
  {
    id: 4,
    title: "AWS Cloud Foundations",
    institution: "AWS Academy",
    date: "December 10, 2026",
    image: "/Image Resources/AWS Certificate.webp",
  },
  {
    id: 5,
    title: "Ethical Hacking Essentials",
    institution: "EC-Council",
    date: "December 14, 2026",
    image: "/Image Resources/EHE Certificate.webp",
  },
];

function ProjectGroup({
  label,
  count,
  featured = false,
  onPrev,
  onNext,
  children,
}: {
  label: string;
  count: number;
  featured?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  children: ReactNode;
}) {
  const inner = (
    <div
      className={`overflow-hidden p-4 sm:p-6 md:p-9 ${
        featured
          ? "rounded-[calc(clamp(1.35rem,2.6vw,2rem)-1px)] card-surface"
          : "surface-card"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-4 md:pb-5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              featured ? "bg-[var(--accent)]" : "bg-[var(--muted-subtle)]"
            }`}
          />
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)] md:text-[11px]">
            {label}
          </h3>
          {featured && (
            <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft-bg)] px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
              Featured
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
            {String(count).padStart(2, "0")} items
          </span>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`${label} carousel controls`}
          >
            <button
              type="button"
              onClick={onPrev}
              aria-label={`Previous slide in ${label}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] md:h-9 md:w-9"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label={`Next slide in ${label}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] md:h-9 md:w-9"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 md:mt-7">{children}</div>
    </div>
  );

  return featured ? <div className="accent-frame">{inner}</div> : inner;
}

export default function Home() {
  const projectsCarousel = useRef<CarouselHandle>(null);
  const designsCarousel = useRef<CarouselHandle>(null);
  const uiuxCarousel = useRef<CarouselHandle>(null);
  const videosCarousel = useRef<CarouselHandle>(null);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--gold-contrast)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      >
        Skip to content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="relative w-full flex flex-col items-center overflow-x-hidden text-[var(--foreground)]"
      >
        {/* ───────────────────────── HOME / HERO ───────────────────────── */}
      <section id="home" className="relative w-full overflow-hidden pb-12 md:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="hero-grid absolute inset-0" />
        </div>

        <div className="container-wide relative z-10 pt-28 sm:pt-32 lg:pt-36">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:gap-20">
            {/* Intro — rendered immediately so the headline paints without waiting for JS */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--success)]">
                  <span className="status-dot" aria-hidden="true" />
                  Open to front-end roles
                </span>
              </div>

              <p className="mt-7 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)] sm:text-[11.5px]">
                Hello, I&apos;m Jericho
              </p>

              <h1 className="mt-3 text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.97] tracking-[-0.035em]">
                <span className="block text-headline-gradient">Front-end</span>{" "}
                <span className="block text-gold-gradient">Web Developer</span>
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="role-badge">Mobile Developer</span>
              </div>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-base md:text-[17px]">
                I design and build responsive, accessible interfaces where clean
                structure meets considered visual detail.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <a
                  href="#projects"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("nav-click", { detail: "projects" }),
                    )
                  }
                  className="btn-gold group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[13px] font-semibold tracking-wide md:text-sm"
                >
                  Explore my work
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  >
                    ↘
                  </span>
                </a>

                <a
                  href="/Resume/Jericho Panganiban CV.pdf"
                  download="Jericho Panganiban CV.pdf"
                  className="btn-ghost group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[13px] font-medium md:text-sm"
                >
                  <svg
                    className="h-4 w-4 text-[var(--accent-text)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" />
                  </svg>
                  Download CV
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--border-color)] pt-6 text-[11px] text-[var(--muted-subtle)]">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  4+ projects shipped
                </span>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  10+ visual designs
                </span>
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  Front-end first · Android capable
                </span>
              </div>
            </div>

            {/* ID card */}
            <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
              <div className="lg:pl-4">
                <ProfileCard />
              </div>
              <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                Hover the card · front-end focus
              </p>
            </div>
          </div>

          <FeaturePanel />
        </div>
      </section>

      {/* ───────────────────────── ABOUT ───────────────────────── */}
      <section
        id="about"
        className="section-shell w-full border-y border-[var(--border-color)] bg-[var(--band)]"
      >
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              index="01"
              label="Background check"
              title={
                <>
                  Front-end by focus.
                  <br />
                  <span className="text-gold-gradient">Designer by instinct.</span>
                </>
              }
              lede="An aspiring developer building functional, modern digital products — with the front-end web as my primary ground and Android as a growing extension of that craft."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-12 lg:gap-6">
            {/* Philosophy */}
            <Reveal className="lg:col-span-7" delay={0.05}>
              <article className="gold-border-hover surface-card flex h-full flex-col p-6 sm:p-8 lg:p-9">
                <h3 className="text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  My passion &amp; philosophy
                </h3>

                <div className="mt-4 space-y-4 text-[13.5px] leading-relaxed text-[var(--muted)] sm:text-[14.5px]">
                  <p>
                    I find joy in the clean process of turning logic structures
                    into stunning, user-centric interfaces. Every build is a
                    conscious milestone toward mastering complex software at scale.
                  </p>
                  <p>
                    My focus is the browser: semantic HTML, resilient CSS,
                    component-driven React, and interactions that feel effortless.
                    I bring the same care to native Android work when a project
                    calls for it.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-color)] pt-6 sm:grid-cols-3">
                  {PRINCIPLES.map((principle) => (
                    <div key={principle.title}>
                      <p className="text-[12px] font-semibold tracking-tight text-[var(--foreground)]">
                        {principle.title}
                      </p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--muted)]">
                        {principle.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
              {/* Focus areas */}
              <Reveal delay={0.1}>
                <div className="gold-border-hover rounded-[clamp(1.25rem,2.4vw,1.9rem)] border border-[var(--border-color)] bg-[var(--card)] p-5 sm:p-6">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                    Areas of focus
                  </h3>

                  <ul className="mt-4 divide-y divide-[var(--border-color)]">
                    {[
                      "Front-end Web Development",
                      "Mobile Development (Android)",
                      "UI / UX & Visual Design",
                    ].map((label) => (
                      <li
                        key={label}
                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="text-[13px] font-medium tracking-tight text-[var(--foreground)]">
                          {label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-[var(--border-color)] pt-4 text-[11px] leading-relaxed text-[var(--muted)]">
                    Front-end web is where I go deepest — component architecture,
                    responsive layout, and polished interaction.
                  </p>
                </div>
              </Reveal>

              {/* Stats */}
              <Reveal delay={0.16}>
                <div className="gold-border-hover rounded-[clamp(1.25rem,2.4vw,1.9rem)] border border-[var(--border-color)] bg-[var(--card)] p-5 sm:p-6">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-subtle)]">
                    At a glance
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
                    {STATS.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                          {stat.value}
                          <span className="font-light text-[var(--color-gold)]">{stat.suffix}</span>
                        </p>
                        <p className="mt-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-subtle)]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── PROJECTS ───────────────────────── */}
      <section id="projects" className="section-shell w-full">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              index="02"
              label="Work portfolio"
              title={
                <>
                  Selected builds &amp;{" "}
                  <span className="text-gold-gradient">visual work.</span>
                </>
              }
              lede="A curated look at applications, interface concepts, design languages, and cinematic edits — organised so the strongest engineering work leads."
            />
          </Reveal>

          <div className="mt-10 space-y-5 md:mt-14 md:space-y-6">
            <Reveal delay={0.04} amount={0.12}>
              <ProjectGroup
                label="Web & Mobile Applications"
                count={MY_PROJECTS.length}
                featured
                onPrev={() => projectsCarousel.current?.prev()}
                onNext={() => projectsCarousel.current?.next()}
              >
                <ImageCarousel ref={projectsCarousel} items={MY_PROJECTS} />
              </ProjectGroup>
            </Reveal>

            <Reveal delay={0.04} amount={0.12}>
              <ProjectGroup
                label="Graphic Concepts & Prints"
                count={MY_DESIGNS.length}
                onPrev={() => designsCarousel.current?.prev()}
                onNext={() => designsCarousel.current?.next()}
              >
                <ImageCarousel ref={designsCarousel} items={MY_DESIGNS} />
              </ProjectGroup>
            </Reveal>

            <Reveal delay={0.04} amount={0.12}>
              <ProjectGroup
                label="UI / UX Concept Interfaces"
                count={MY_UIUX.length}
                onPrev={() => uiuxCarousel.current?.prev()}
                onNext={() => uiuxCarousel.current?.next()}
              >
                <ProjectGallery ref={uiuxCarousel} projects={MY_UIUX} />
              </ProjectGroup>
            </Reveal>

            <Reveal delay={0.04} amount={0.12}>
              <ProjectGroup
                label="Videography & Cinematic Edits"
                count={MY_VIDEOS.length}
                onPrev={() => videosCarousel.current?.prev()}
                onNext={() => videosCarousel.current?.next()}
              >
                <ProjectGallery ref={videosCarousel} projects={MY_VIDEOS} />
              </ProjectGroup>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SKILLS ───────────────────────── */}
      <section
        id="skills"
        className="section-shell w-full border-y border-[var(--border-color)] bg-[var(--band)]"
      >
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              index="03"
              label="Development toolkit"
              title={
                <>
                  A front-end core,{" "}
                  <span className="text-gold-gradient">with range.</span>
                </>
              }
              lede="Tools are grouped by depth of practice — the front-end ecosystem first, Android and production tools supporting it."
            />
          </Reveal>

          <div className="mt-10 md:mt-14">
            <SkillShowcase
              frontendSkills={FRONTEND_SKILLS}
              mobileSkills={MOBILE_SKILLS}
              designSkills={DESIGN_SKILLS}
              miscSkills={MISC_SKILLS}
            />
          </div>

          {/* Certifications */}
          <div className="mt-16 border-t border-[var(--border-color)] pt-14 md:mt-24 md:pt-20">
            <Reveal>
              <SectionHeading
                index="03b"
                label="Credentials"
                align="center"
                title={
                  <>
                    Verified{" "}
                    <span className="text-gold-gradient">certifications.</span>
                  </>
                }
                lede="Formal training and programmes that back the practical work."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <CertificateGallery certificates={MY_CERTIFICATES} />
            </Reveal>
          </div>
        </div>
      </section>

        {/* ───────────────────────── CONTACT ───────────────────────── */}
        <ContactSection />
      </main>
    </>
  );
}
