import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getProject } from "@/lib/content";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-display font-semibold mb-4">Project not found</h1>
        <Button asChild variant="outline"><Link to="/projects"><ArrowLeft />Back to projects</Link></Button>
      </div>
    );
  }

  return (
    <article className="container py-12 md:py-16 max-w-3xl">
      <Link to="/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="size-4" /> All projects
      </Link>
      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
        </div>
      )}
      <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4">{project.title}</h1>
      <p className="text-xl text-muted-foreground mb-6 font-display">{project.summary}</p>

      {project.collaborators && project.collaborators.length > 0 && (
        <p className="text-sm text-muted-foreground mb-6">
          With {project.collaborators.join(", ")}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-8">
        {project.links.website && (
          <Button asChild variant="outline"><a href={project.links.website} target="_blank" rel="noopener noreferrer"><ExternalLink />Website</a></Button>
        )}
        {project.links.github && (
          <Button asChild variant="outline"><a href={project.links.github} target="_blank" rel="noopener noreferrer"><Github />Code</a></Button>
        )}
        {project.papers?.map((paper) => (
          <Button key={paper.url} asChild variant="outline">
            <a href={paper.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink />{paper.label}
            </a>
          </Button>
        ))}
      </div>

      {project.cover && <img src={project.cover} alt="" className="w-full rounded-lg shadow-elegant-md mb-8" />}

      <Markdown>{project.body}</Markdown>
    </article>
  );
};

export default ProjectDetail;
