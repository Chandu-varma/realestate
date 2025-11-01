import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/cards/ServiceCard";
import { PROJECTS, PLOT_TYPES } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import ProjectCard from "@/components/cards/ProjectCard";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-banner");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] bg-gray-800">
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
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Find Your Dream Plot or Villa
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Discover CRDA-approved layouts and premium villas in prime locations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/projects">Current Projects</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/upcoming-projects">Upcoming Projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Current Projects Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Current Projects</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our portfolio of ready-to-own plots and properties.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.filter(p => p.status === 'current').slice(0,3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Types of Plots Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Types of Properties</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer a diverse range of properties to suit your investment and lifestyle needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLOT_TYPES.map((plotType) => (
              <ServiceCard key={plotType.slug} service={plotType} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Projects Section */}
       <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Upcoming Projects</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              Get a sneak peek into the future of luxury living.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.filter(p => p.status === 'upcoming').map((project) => (
                <div key={project.slug} className="relative group">
                    <ProjectCard project={project} />
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Coming Soon</Badge>
                </div>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary">
              <Link href="/upcoming-projects">Explore All Upcoming</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
