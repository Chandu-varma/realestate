import Image from "next/image";
import { CheckCircle } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { ABOUT_HOSPITAL } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-hospital');

  return (
    <div>
      <PageHeader
        title="About FetalMed Solutions"
        subtitle="Our commitment to compassionate care and clinical excellence in fetal medicine."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-8">{ABOUT_HOSPITAL.mission}</p>
            <h2 className="font-headline text-3xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-lg text-muted-foreground">{ABOUT_HOSPITAL.vision}</p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Values</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              The principles that guide every decision we make and every family we serve.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ABOUT_HOSPITAL.values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                     <CheckCircle className="w-8 h-8" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="font-headline text-xl mb-2">{value.title}</CardTitle>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
