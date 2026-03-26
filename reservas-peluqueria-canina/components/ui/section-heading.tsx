type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-secondary)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-tight text-[var(--color-text)] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-[color:rgba(21,21,21,0.72)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
