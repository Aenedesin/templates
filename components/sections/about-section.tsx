import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[36px] border border-black/6 bg-white p-10 shadow-[0_18px_55px_rgba(21,21,21,0.06)] lg:p-14">
        <SectionHeading
          eyebrow="Sobre nosotros"
          title={siteConfig.about.title}
          description={siteConfig.about.description}
        />
      </div>
    </section>
  );
}
