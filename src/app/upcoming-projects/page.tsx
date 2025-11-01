import PageHeader from "@/components/common/PageHeader";
import ProjectCard from "@/components/cards/ProjectCard";
import { PROJECTS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export default function UpcomingProjectsPage() {
  const upcomingProjects = PROJECTS.filter(p => p.status === 'upcoming');

  return (
    <div>
      <PageHeader
        title="Upcoming Projects"
        subtitle="Get an exclusive look at our future developments, from luxury villas to expansive new layouts."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingProjects.map((project) => (
             <div key={project.slug} className="relative group">
                <ProjectCard project={project} />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Coming Soon</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
