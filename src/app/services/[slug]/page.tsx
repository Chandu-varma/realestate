import { notFound } from "next/navigation";
import Image from "next/image";
import { CheckCircle, Info } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import PageHeader from "@/components/common/PageHeader";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type ServicePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = PlaceHolderImages.find(p => p.id === service.image);

  return (
    <div>
      <PageHeader title={service.title} subtitle={service.description} />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3">
            <h2 className="font-headline text-3xl font-bold mb-4">About this Service</h2>
            <p className="text-lg text-muted-foreground mb-8">{service.longDescription}</p>
            
            <h3 className="font-headline text-2xl font-bold mb-4">Key Benefits</h3>
            <ul className="space-y-3">
              {service.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="sticky top-24">
              {serviceImage && (
                <div className="rounded-lg overflow-hidden shadow-lg mb-8">
                  <Image
                    src={serviceImage.imageUrl}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={serviceImage.imageHint}
                  />
                </div>
              )}
              {service.slug === 'nt-scan' && (
                <Alert className="bg-accent/20 border-accent/50">
                  <Info className="h-4 w-4 text-accent" />
                  <AlertTitle className="text-accent-foreground font-headline">Try Our AI Tool</AlertTitle>
                  <AlertDescription className="text-accent-foreground/80">
                    Get a preliminary risk assessment using our AI-powered Aneuploidy Risk Calculator.
                    <Button asChild variant="link" className="p-0 h-auto ml-1 text-accent">
                      <Link href="/risk-calculator">Try it now</Link>
                    </Button>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
