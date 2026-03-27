import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[var(--radius-2xl)] border border-white/12 bg-black/25 p-10 shadow-[0_22px_80px_rgba(0,0,0,0.5)] backdrop-blur lg:p-14">
        <SectionHeading
          eyebrow="Sobre nosotros"
          title={siteConfig.about.title}
          description={siteConfig.about.description}
        />
      </div>
    </section>
  );
}
