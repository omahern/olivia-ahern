import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getProject } from "@/lib/content";
import { ResearchMedia } from "@/components/ResearchMedia";
import { ResourceLinks } from "@/components/ResourceLinks";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="container py-20 text-center">
        <h1 className="section-heading mb-4">Not found</h1>
        <Button asChild variant="outline"><Link to="/projects"><ArrowLeft />Back to research</Link></Button>
      </div>
    );
  }

  return (
    <article className="container py-12 md:py-16 max-w-3xl">
      <Link to="/projects" className="small-text inline-flex items-center gap-1 text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="size-4" /> All research
      </Link>
      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((t) => <Badge key={t} variant="outline" className="sticker">{t}</Badge>)}
        </div>
      )}
      <h1 className="section-heading mb-4">{project.title}</h1>
      <p className="max-w-[70ch] text-muted-foreground mb-6 ">{project.summary}</p>

      {project.collaborators && project.collaborators.length > 0 && (
        <p className="small-text text-muted-foreground mb-6">
          With {project.collaborators.join(", ")}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-8">
        {project.links.website && (
          <Button asChild variant="outline"><a href={project.links.website} target="_blank" rel="noopener noreferrer"><ExternalLink />Website</a></Button>
        )}
        {project.papers?.map((paper) => (
          <Button key={paper.url} asChild variant="outline">
            <a href={paper.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink />{paper.label}
            </a>
          </Button>
        ))}
      </div>

      <ResourceLinks code={project.links.github} data={project.links.data} />
      <div className="rounded-lg overflow-hidden my-8"><ResearchMedia project={project} /></div>

      <Markdown>{project.body}</Markdown>
    </article>
  );
};

export default ProjectDetail;
