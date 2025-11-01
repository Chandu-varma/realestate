import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Project } from "@/lib/types";
import { ArrowRight } from "lucide-react";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = PlaceHolderImages.find(p => p.id === project.banner);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl group">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="overflow-hidden">
          {projectImage && (
              <Image
                  src={projectImage.imageUrl}
                  alt={project.name}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={projectImage.imageHint}
              />
          )}
        </div>
        <CardHeader>
            <CardTitle className="text-xl">{project.name}</CardTitle>
            <CardDescription>{project.location}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
        </CardContent>
       </Link>
      <CardFooter className="flex justify-between items-center">
          <Badge variant={project.approval === 'CRDA Approved' ? "default" : "secondary"}>{project.approval}</Badge>
          <Button asChild variant="ghost" size="sm">
            <Link href={`/projects/${project.slug}`}>
                View Details <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
      </CardFooter>
    </Card>
  );
}
