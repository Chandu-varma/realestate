import PageHeader from "@/components/common/PageHeader";
import ServiceCard from "@/components/cards/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function ServicesPage() {
  return (
    <div>
      <PageHeader
        title="Our Services"
        subtitle="A comprehensive range of fetal medicine services, from routine scans to advanced diagnostics."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}
