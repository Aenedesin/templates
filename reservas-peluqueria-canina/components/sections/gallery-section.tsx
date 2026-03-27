import Image from "next/image";

import { galleryImages } from "@/config/gallery";
import { SectionHeading } from "@/components/ui/section-heading";

export function GallerySection() {
  return (
    <section id="galeria" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Galeria"
        title="Imagenes reemplazables desde /public/images."
        description="No usamos URLs externas. Cambia los archivos JPG manteniendo los mismos nombres."
        align="center"
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {galleryImages.map((image, index) => (
          <figure
            key={image.src}
            className={`group relative overflow-hidden rounded-[var(--radius-xl)] border border-black/6 bg-white/80 shadow-[var(--shadow-soft)] ${
              index === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div
              className={`relative bg-white ${
                index === 0 ? "h-[360px] sm:h-[460px]" : "h-[280px] sm:h-[320px]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
