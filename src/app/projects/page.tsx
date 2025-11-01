import PageHeader from "@/components/common/PageHeader";
import ProjectCard from "@/components/cards/ProjectCard";
import { PROJECTS } from "@/lib/constants";

export default function CurrentProjectsPage() {
  const currentProjects = PROJECTS.filter(p => p.status === 'current');

  return (
    <div>
      <PageHeader
        title="Current Projects"
        subtitle="Explore our portfolio of CRDA-approved open plots and premium layouts ready for you."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
