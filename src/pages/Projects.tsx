import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/Markdown";
import { getProjects } from "@/lib/content";

const TAG_COLORS = [
  "bg-primary/15 text-primary border-primary/30",
  "bg-accent/15 text-accent border-accent/30",
  "bg-muted text-foreground border-border",
];
const tagColor = (i: number) => TAG_COLORS[i % TAG_COLORS.length];

const Projects = () => {
  const projects = getProjects();

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Research</h1>
        
      </div>

      <div className="space-y-10 max-w-4xl">
        {projects.map((p) => (
          <Card key={p.slug} className="shadow-elegant-sm overflow-hidden">
            {p.cover && (
              <div className="bg-gradient-hero">
                <img src={p.cover} alt={p.title} className="w-full h-auto object-contain" />
              </div>
            )}
            <CardContent className="p-6 md:p-8">
              <h2 className="font-display text-2xl md:text-3xl font-semibold mb-3">{p.title}</h2>
              <p className="text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: p.summary }} />

              {p.collaborators && p.collaborators.length > 0 && (
                <p className="text-sm text-muted-foreground mb-4">
                  With {p.collaborators.join(", ")}
                </p>
              )}

              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                  ))}
                </div>
              )}

              {(p.papers?.length || p.links.website || p.links.github) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.links.website && (
                    <a
                      href={p.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker text-xs bg-accent/15 text-accent-foreground hover:bg-accent/25 transition-colors"
                    >
                      Website
                    </a>
                  )}
                  {p.links.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker text-xs bg-accent/15 text-accent-foreground hover:bg-accent/25 transition-colors"
                    >
                      Code
                    </a>
                  )}
                  {p.papers?.map((paper) => (
                    <a
                      key={paper.url}
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker text-xs bg-accent/15 text-foreground hover:bg-accent/25 transition-colors"
                    >
                      {paper.label}
                    </a>
                  ))}
                </div>
              )}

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
