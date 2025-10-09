import Link from "next/link";
import Image from "next/image";
import { DOCTORS, REVIEWS, SERVICES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/cards/ServiceCard";
import DoctorProfileCard from "@/components/cards/DoctorProfileCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-primary/20">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Compassionate Care for Your Journey
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Expert fetal medicine and ultrasound services to support you and your baby's health at every step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link href="/risk-calculator">Aneuploidy Risk Tool</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Specialized Services</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer a comprehensive range of advanced diagnostic and counseling services tailored to your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Experts</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              Our team of dedicated and experienced specialists are here to provide the best care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {DOCTORS.slice(0, 2).map((doctor) => (
              <DoctorProfileCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary">
              <Link href="/doctors">Meet The Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Patients Say</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              Stories of trust, care, and reassurance from the families we've served.
            </p>
          </div>
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {REVIEWS.map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex flex-col items-center text-center justify-center p-6 aspect-auto h-full">
                        <p className="text-muted-foreground italic">"{review.quote}"</p>
                        <p className="mt-4 font-bold text-foreground">{review.name}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

    </div>
  );
}
