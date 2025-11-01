'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check, Home as HomeIcon, Landmark, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

const counters = [
    { icon: Landmark, end: 25, label: "Successful Projects", suffix: "+" },
    { icon: Users, end: 500, label: "Happy Customers", suffix: "+" },
    { icon: HomeIcon, end: 40, label: "Average Value Growth", suffix: "%" },
]

function AnimatedCounter({ end, suffix }: { end: number, suffix: string }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000;
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            const progress = (frame / totalFrames);
            setCount(Math.round(end * progress));

            if (frame === totalFrames) {
                clearInterval(counter);
            }
        }, frameRate);

        return () => clearInterval(counter);
    }, [end]);

    return <span className="text-4xl font-bold text-primary">{count}{suffix}</span>;
}

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-banner-guntur");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] bg-gray-800">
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
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl">
            Invest Smart, Live Better — Premium CRDA-Approved Plots in Guntur.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            Discover your gateway to prosperity with our strategically located, government-approved properties.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/current-projects">Current Projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link href="/future-projects">Future Projects</Link>
            </Button>
             <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Welcome to SkyView Estates</h2>
             <p className="mt-4 max-w-3xl mx-auto text-muted-foreground text-lg">
                Your trusted partner in Guntur's real estate landscape. We specialize in developing CRDA-approved layouts that promise not just a piece of land, but a foundation for your future and a legacy for your generations.
            </p>
        </div>
      </section>

      {/* Counters Section */}
       <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {counters.map((counter) => {
                    const Icon = counter.icon;
                    return (
                        <div key={counter.label} className="flex flex-col items-center">
                            <Icon className="w-12 h-12 mb-4 text-primary" />
                            <AnimatedCounter end={counter.end} suffix={counter.suffix} />
                            <p className="text-lg mt-2">{counter.label}</p>
                        </div>
                    );
                })}
            </div>
          </div>
       </section>

       {/* Why Choose Us */}
       <section className="py-16 lg:py-24 bg-background">
         <div className="container mx-auto px-4">
           <div className="grid lg:grid-cols-2 gap-12 items-center">
             <div>
                <h2 className="text-3xl md:text-4xl font-bold">Why Invest With SkyView Estates?</h2>
                <p className="mt-4 text-muted-foreground text-lg">We are more than just real estate developers. We are visionaries committed to creating value, trust, and prosperity for our clients in the heart of Andhra Pradesh.</p>
                <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-4">
                        <Check className="w-6 h-6 text-green-600 mt-1 shrink-0" />
                        <div>
                            <h4 className="font-semibold">100% CRDA-Approved Projects</h4>
                            <p className="text-muted-foreground text-sm">Invest with confidence in fully government-compliant properties.</p>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <Check className="w-6 h-6 text-green-600 mt-1 shrink-0" />
                        <div>
                            <h4 className="font-semibold">Assured Plot Appreciation</h4>
                            <p className="text-muted-foreground text-sm">Benefit from our strategic site selection in high-growth corridors.</p>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <Check className="w-6 h-6 text-green-600 mt-1 shrink-0" />
                        <div>
                            <h4 className="font-semibold">Transparent Documentation</h4>
                            <p className="text-muted-foreground text-sm">Enjoy a hassle-free process with clear and complete paperwork.</p>
                        </div>
                    </li>
                </ul>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/about">Learn More About Us</Link>
                </Button>
             </div>
              <div className="grid grid-cols-2 gap-4">
                  <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=700&fit=crop&q=80" alt="Happy family" width={500} height={700} className="rounded-lg shadow-lg object-cover aspect-[3/4]" />
                  <Image src="https://images.unsplash.com/photo-1579307844033-5c2f0f35639f?w=500&h=700&fit=crop&q=80" alt="Modern house" width={500} height={700} className="rounded-lg shadow-lg object-cover aspect-[3/4] mt-8" />
              </div>
           </div>
         </div>
       </section>

    </div>
  );
}
