import type { Skill } from "./SkillCarousel";
import { SkillCarousel } from "./SkillCarousel";
import Reveal from "./Reveal";

interface SkillShowcaseProps {
  frontendSkills: Skill[];
  mobileSkills: Skill[];
  designSkills: Skill[];
  miscSkills: Skill[];
}

interface SkillCategoryProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  tag: string;
  skills: Skill[];
  direction?: "left" | "right";
  speed?: number;
  featured?: boolean;
  className?: string;
  delay?: number;
}

function SkillCategory({
  index,
  eyebrow,
  title,
  description,
  tag,
  skills,
  direction = "left",
  speed = 30,
  featured = false,
  className = "",
  delay = 0,
}: SkillCategoryProps) {
  return (
    <Reveal className={className} delay={delay} amount={0.15}>
      <section className={featured ? "accent-frame h-full" : ""}>
        <div
          className={`flex h-full flex-col p-6 sm:p-7 md:p-8 ${
            featured ? "card-surface" : "surface-card card-hover"
          } rounded-[calc(clamp(1.25rem,2.4vw,1.9rem)-1px)]`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="eyebrow eyebrow-center">
                <span className="text-[var(--muted-subtle)]">{index}</span>
                <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
                {eyebrow}
              </p>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--foreground)] sm:text-xl md:text-2xl">
                {title}
              </h3>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--muted)] sm:text-[14px]">
                {description}
              </p>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${
                featured
                  ? "border-[var(--accent)]/30 bg-[var(--accent-soft-bg)] text-[var(--accent-text)]"
                  : "border-[var(--border-color)] bg-[var(--panel)] text-[var(--muted-subtle)]"
              }`}
            >
              {featured && (
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              )}
              {tag}
            </span>
          </div>

          <div className="mt-6">
            <SkillCarousel skills={skills} direction={direction} speed={speed} label={title} />
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default function SkillShowcase({
  frontendSkills,
  mobileSkills,
  designSkills,
  miscSkills,
}: SkillShowcaseProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <SkillCategory
          index="A"
          eyebrow="Primary craft"
          title="Front-End Web"
          description="Semantic HTML, modern CSS, React, and component-driven interfaces that hold up on any screen."
          tag="Core focus"
          skills={frontendSkills}
          direction="left"
          speed={30}
          featured
          className="lg:col-span-12"
        />

        <SkillCategory
          index="B"
          eyebrow="Secondary"
          title="Mobile Development"
          description="Native Android fundamentals — Java, Material patterns, and local data with SQLite."
          tag="Growing"
          skills={mobileSkills}
          direction="right"
          speed={34}
          className="lg:col-span-6"
          delay={0.06}
        />

        <SkillCategory
          index="C"
          eyebrow="Supporting"
          title="Supporting Languages"
          description="Additional languages and data stores I work with beyond the primary stack."
          tag="Also"
          skills={miscSkills}
          direction="left"
          speed={36}
          className="lg:col-span-6"
          delay={0.12}
        />

        {/* Productive tools — last in the hierarchy */}
        <SkillCategory
          index="D"
          eyebrow="Production tools"
          title="Design & 3D Tools"
          description="Layout, brand visuals, 3D and motion work across print and screen."
          tag="Visual"
          skills={designSkills}
          direction="right"
          speed={38}
          className="lg:col-span-12"
          delay={0.18}
        />
      </div>
    </div>
  );
}
