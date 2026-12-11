import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/Markdown";
import { getProjects } from "@/lib/content";
import { ResearchMedia } from "@/components/ResearchMedia";
import { ResourceLinks } from "@/components/ResourceLinks";

const Projects = () => {
  const projects = getProjects();

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mb-10">
        <h1 className="section-heading mb-3">Research</h1>
        
      </div>

      <div className="space-y-10 max-w-4xl">
        {projects.map((p) => (
          <Card key={p.slug} className="shadow-none overflow-hidden rounded-none">
            {(p.cover || p.video || p.image) && (
              <div className="bg-gradient-hero">
                <ResearchMedia project={p} />
              </div>
            )}
            <CardContent className="p-6 md:p-8">
              <h2 className="card-title mb-3">{p.title}</h2>
              <p className="text-muted-foreground mb-4 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: p.summary }} />

              {p.collaborators && p.collaborators.length > 0 && (
                <p className="text-muted-foreground mb-4">
                  With {p.collaborators.join(", ")}
                </p>
              )}

              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="sticker ">{t}</Badge>
                  ))}
                </div>
              )}

              {(p.papers?.length || p.links.website || p.links.github) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {(() => {
                    const items: { label: string; url: string }[] = [];
                    if (p.links.website) items.push({ label: "Website", url: p.links.website });
                    if (p.papers) items.push(...p.papers);
                    return items.map((it, i) => (
                      <a
                        key={it.url}
                        href={it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sticker hover:opacity-80 transition-opacity"
                      >
                        {it.label}
                      </a>
                    ));
                  })()}
                </div>
              )}

              <ResourceLinks code={p.links.github} data={p.links.data} />

              {p.body.trim() && (
                <div className="prose-content">
                  <Markdown>{p.body}</Markdown>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Projects;
