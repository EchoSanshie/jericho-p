import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  index,
  label,
  title,
  lede,
  align = "left",
  className = "",
  children,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`${
        centered ? "flex flex-col items-center text-center" : "flex flex-col items-start text-left"
      } ${className}`}
    >
      <p className={`eyebrow ${centered ? "eyebrow-center" : ""}`}>
        <span className="text-[var(--muted-subtle)]">{index}</span>
        <span aria-hidden="true" className="h-3 w-px bg-[var(--border-strong)]" />
        {label}
      </p>

      <h2 className="section-title mt-4 md:mt-5">{title}</h2>

      {lede ? (
        <p className={`section-lede mt-4 md:mt-5 ${centered ? "mx-auto" : ""}`}>{lede}</p>
      ) : null}

      {children ? <div className="mt-6 md:mt-8">{children}</div> : null}
    </div>
  );
}
