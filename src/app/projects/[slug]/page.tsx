import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, LayoutPanelTop, GalleryHorizontal, FileDown, CheckCircle } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import PageHeader from "@/components/common/PageHeader";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const locationMapImage = PlaceHolderImages.find(p => p.id === project.locationMap);
  const siteMapImage = PlaceHolderImages.find(p => p.id === project.siteMap);
  const albumImages = project.album.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);

  return (
    <div>
      <PageHeader title={project.name} subtitle={project.location} />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
                
                {/* Description Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Project Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{project.description}</p>
                    </CardContent>
                </Card>
                
                {/* Gallery Section */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <GalleryHorizontal className="w-6 h-6 text-primary" />
                        Gallery
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {albumImages.map((image, index) => image && (
                            <div key={index} className="overflow-hidden rounded-lg shadow-md group">
                                <Image
                                    src={image.imageUrl}
                                    alt={`${project.name} gallery image ${index + 1}`}
                                    width={400}
                                    height={300}
                                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                                    data-ai-hint={image.imageHint}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Maps Section */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <LayoutPanelTop className="w-6 h-6 text-primary" />
                            Site Map
                        </h2>
                        {siteMapImage && (
                             <div className="overflow-hidden rounded-lg border">
                                <Image src={siteMapImage.imageUrl} alt={`${project.name} Site Map`} width={600} height={450} className="w-full h-auto" data-ai-hint={siteMapImage.imageHint} />
                             </div>
                        )}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                           <MapPin className="w-6 h-6 text-primary" />
                            Location Map
                        </h2>
                        {locationMapImage && (
                             <div className="overflow-hidden rounded-lg border">
                                <Image src={locationMapImage.imageUrl} alt={`${project.name} Location Map`} width={600} height={450} className="w-full h-auto" data-ai-hint={locationMapImage.imageHint} />
                             </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Project Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                           <div className="flex justify-between">
                                <span className="text-muted-foreground">Status:</span>
                                <Badge variant={project.status === 'current' ? 'default' : 'secondary'}>{project.status === 'current' ? 'Ready to Construct' : 'Coming Soon'}</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Approval:</span>
                                <strong>{project.approval}</strong>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Total Area:</span>
                                <strong>{project.details.totalArea}</strong>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Plot Sizes:</span>
                                <strong>{project.details.plotSizes}</strong>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Amenities</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm">
                                {project.details.amenities.map(amenity => (
                                    <li key={amenity} className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-600" />
                                        <span className="text-muted-foreground">{amenity}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <Button asChild className="w-full" size="lg">
                        <Link href={project.brochureUrl} target="_blank">
                            <FileDown className="mr-2" />
                            Download Brochure
                        </Link>
                    </Button>
                </div>
            </aside>
        </div>
      </div>
    </div>
  );
}
