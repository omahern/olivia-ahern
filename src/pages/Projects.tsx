import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProjects } from "@/lib/content";

const Projects = () => {
  const projects = getProjects();

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Projects</h1>
        <p className="text-muted-foreground">Selected ongoing and completed research projects.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="group"
          >
            <Card className="h-full shadow-elegant-sm group-hover:shadow-elegant-lg group-hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              <div className="aspect-[16/9] bg-gradient-hero relative">
                {p.cover && <img src={p.cover} alt="" className="w-full h-full object-cover" />}
                <span className={`absolute top-3 right-3 text-xs font-medium px-2 py-1 rounded-full backdrop-blur ${
                  p.status === "Active" ? "bg-accent/90 text-accent-foreground" : "bg-background/90 text-foreground"
                }`}>
                  {p.status}
                </span>
              </div>
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{p.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Projects;
