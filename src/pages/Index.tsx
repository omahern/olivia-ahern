import { Link } from "react-router-dom";
import { Mail, Github, Twitter, Linkedin, GraduationCap, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Markdown } from "@/components/Markdown";
import { getAbout, getPublications, getProjects, getPosts } from "@/lib/content";

const linkIcon = (key: string) => {
  switch (key) {
    case "scholar": return <GraduationCap className="size-4" />;
    case "github": return <Github className="size-4" />;
    case "twitter": return <Twitter className="size-4" />;
    case "linkedin": return <Linkedin className="size-4" />;
    case "orcid": return <span className="text-xs font-bold">iD</span>;
    default: return null;
  }
};

const Index = () => {
  const about = getAbout();
  const latestPub = getPublications()[0];
  const latestProj = getProjects()[0];
  const latestPost = getPosts()[0];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle opacity-60" aria-hidden />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
              {about.role} · {about.affiliation}
            </p>
            <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[1.05] mb-6">
              {about.name}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8 font-display">
              {about.tagline}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {about.interests.map((i) => (
                <Badge key={i} variant="secondary" className="text-sm py-1 px-3">{i}</Badge>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild>
                <a href={`mailto:${about.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
              {Object.entries(about.links).map(([k, v]) => (
                <Button key={k} variant="outline" size="icon" asChild aria-label={k}>
                  <a href={v} target="_blank" rel="noopener noreferrer">{linkIcon(k)}</a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-display font-semibold mb-6">About</h2>
          <Markdown>{about.body}</Markdown>
        </div>
      </section>

      <section className="container py-12 md:py-16 border-t border-border">
        <h2 className="text-3xl font-display font-semibold mb-8">Highlights</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {latestPub && (
            <Card className="shadow-elegant-sm hover:shadow-elegant-md transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">Latest publication</p>
                <h3 className="font-display text-xl font-semibold mb-2 leading-tight">{latestPub.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{latestPub.venue} · {latestPub.year}</p>
                <Link to="/publications" className="mt-auto text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                  View all <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          )}
          {latestProj && (
            <Card className="shadow-elegant-sm hover:shadow-elegant-md transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">Latest project</p>
                <h3 className="font-display text-xl font-semibold mb-2 leading-tight">{latestProj.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{latestProj.summary}</p>
                <Link to={`/projects/${latestProj.slug}`} className="mt-auto text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                  Read more <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          )}
          {latestPost && (
            <Card className="shadow-elegant-sm hover:shadow-elegant-md transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">Latest writing</p>
                <h3 className="font-display text-xl font-semibold mb-2 leading-tight">{latestPost.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{latestPost.excerpt}</p>
                <Link to={`/writing/${latestPost.slug}`} className="mt-auto text-sm font-medium text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                  Read post <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </>
  );
};

export default Index;
