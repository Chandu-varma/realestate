import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, FileDown, GalleryHorizontal, DraftingCompass } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CURRENT_PROJECTS } from "@/lib/constants";

export default function CurrentProjectsPage() {
  const project = CURRENT_PROJECTS[0]; // Assuming only one current project for this page design

  const locationMapImage = PlaceHolderImages.find(p => p.id === project.locationMap);
  const siteMapImage = PlaceHolderImages.find(p => p.id === project.siteMap);
  const albumImages = project.album.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);

  return (
    <div>
      <PageHeader title={project.name} subtitle={project.location} />
      <div className="container mx-auto px-4 py-16 lg:py-24 space-y-16">
        {/* Overview & Amenities */}
        <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
                <p className="text-muted-foreground text-lg mb-8">{project.description}</p>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary text-secondary-foreground">
                    <span className="font-semibold">CRDA Approved Layout:</span>
                    <Badge variant="default">{project.approval}</Badge>
                </div>
            </div>
             <div>
                <h3 className="text-2xl font-bold mb-4">Plot Sizes</h3>
                <p className="text-lg text-primary font-semibold">{project.details.plotSizes}</p>
            </div>
        </div>

        {/* Amenities */}
        <section>
            <h2 className="text-3xl font-bold text-center mb-12">World-Class Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
                {project.details.amenities.map(amenity => {
                    const Icon = amenity.icon;
                    return (
                        <Card key={amenity.name} className="p-6 flex flex-col items-center justify-center gap-4 hover:shadow-lg transition-shadow hover:-translate-y-1">
                            <div className="bg-primary/10 text-primary p-4 rounded-full">
                               <Icon className="w-8 h-8" />
                            </div>
                            <p className="font-semibold text-sm">{amenity.name}</p>
                        </Card>
                    );
                })}
            </div>
        </section>

        {/* Investment Advantages */}
         <section>
            <h2 className="text-3xl font-bold text-center mb-12">Investment Advantages</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {project.details.investment.map((advantage, index) => (
                    <Card key={index} className="p-6 flex items-start gap-4">
                        <Check className="w-8 h-8 text-green-600 mt-1 shrink-0" />
                        <p className="text-muted-foreground">{advantage}</p>
                    </Card>
                ))}
            </div>
        </section>

        {/* Maps Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <DraftingCompass className="w-8 h-8 text-primary" />
                    Site Map & Layout
                </h2>
                <p className="text-muted-foreground mb-6">Explore the detailed layout of SkyView Green Township, highlighting plots, roads, and amenity zones.</p>
                {siteMapImage && (
                     <div className="overflow-hidden rounded-lg border shadow-lg">
                        <Image src={siteMapImage.imageUrl} alt={`${project.name} Site Map`} width={800} height={600} className="w-full h-auto" data-ai-hint={siteMapImage.imageHint} />
                     </div>
                )}
            </div>
            <div>
                <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                   <MapPin className="w-8 h-8 text-primary" />
                    Location Highlights
                </h2>
                 <p className="text-muted-foreground mb-6">Discover the strategic location and connectivity advantages of our premium project.</p>
                {locationMapImage && (
                     <div className="overflow-hidden rounded-lg border shadow-lg">
                        <Image src={locationMapImage.imageUrl} alt={`${project.name} Location Map`} width={800} height={600} className="w-full h-auto" data-ai-hint={locationMapImage.imageHint} />
                     </div>
                )}
            </div>
        </section>

        {/* Gallery Section */}
        <section>
            <h2 className="text-3xl font-bold text-center mb-12">
                Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {albumImages.map((image, index) => image && (
                    <div key={index} className="overflow-hidden rounded-lg shadow-md group">
                        <Image
                            src={image.imageUrl}
                            alt={`${project.name} gallery image ${index + 1}`}
                            width={400}
                            height={300}
                            className="w-full h-auto object-cover aspect-video transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={image.imageHint}
                        />
                    </div>
                ))}
            </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-secondary text-secondary-foreground rounded-lg p-8 md:p-16">
            <h2 className="text-3xl font-bold mb-4 text-primary">Interested in SkyView Green Township?</h2>
            <p className="max-w-2xl mx-auto mb-8">Download our detailed brochure or get in touch with our sales team via WhatsApp for more information.</p>
            <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                    <Link href={project.brochureUrl} target="_blank">
                        <FileDown className="mr-2" />
                        Download Brochure
                    </Link>
                </Button>
                 <Button asChild size="lg" variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary/10">
                    <Link href={`https://wa.me/919876543210?text=Hello%2C%20I'm%20interested%20in%20SkyView%20Green%20Township%20plots.`} target="_blank">
                        Contact via WhatsApp
                    </Link>
                </Button>
            </div>
        </section>
      </div>
    </div>
  );
}
