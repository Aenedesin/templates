import { services } from "@/config/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";

export function ServicesSection() {
  const activeServices = services.filter((service) => service.active);

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Servicios"
        title="Servicios con precios editables y listos para vender."
        description="Los servicios vienen desde configuracion para que puedas activar, desactivar o ajustar precios sin tocar componentes."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {activeServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
