import PageHeader from "@/components/common/PageHeader";
import { FUTURE_PROJECTS } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Check } from "lucide-react";

export default function FutureProjectsPage() {
  return (
    <div>
      <PageHeader
        title="The Future is Bright"
        subtitle="Get an exclusive look at our upcoming developments, set to redefine luxury and investment in the Guntur-Amaravati region."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FUTURE_PROJECTS.map((project) => {
            const bannerImg = PlaceHolderImages.find(p => p.id === project.banner)
            return (
             <div key={project.name} className="relative group">
                <Card className="h-full flex flex-col">
                    {bannerImg &&
                        <Image src={bannerImg.imageUrl} alt={project.name} width={600} height={400} className="w-full h-48 object-cover rounded-t-lg" data-ai-hint={bannerImg.imageHint} />
                    }
                    <CardHeader>
                        <CardTitle>{project.name}</CardTitle>
                        <CardDescription>{project.type}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <h4 className="font-semibold mb-2">Location Advantages:</h4>
                        <ul className="space-y-2 text-sm">
                            {project.advantages.map(adv => (
                                <li key={adv} className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-600 mt-1 shrink-0" />
                                    <span className="text-muted-foreground">{adv}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                         <Badge variant="secondary">{project.launch}</Badge>
                    </CardFooter>
                </Card>
            </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
