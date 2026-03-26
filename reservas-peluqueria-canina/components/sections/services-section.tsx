import { services } from "@/config/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";

export function ServicesSection() {
  const activeServices = services.filter((service) => service.active !== false);

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Servicios"
        title="Servicios editables con precios claros."
        description="Cambia precios, duracion e imagenes desde configuracion. Las tarjetas se adaptan solas."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {activeServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
