import { Link } from "react-router-dom";
import { Mail, Github, Twitter, Linkedin, GraduationCap, ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getAbout, getPublications, getProjects } from "@/lib/content";
import { PublicationLinks } from "@/components/PublicationLinks";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";
import portrait from "@/assets/portrait.jpg";

const linkIcon = (key: string) => {
  switch (key) {
    case "scholar": return <GraduationCap className="size-4" />;
    case "github": return <Github className="size-4" />;
    case "twitter": return <Twitter className="size-4" />;
    case "linkedin": return <Linkedin className="size-4" />;
    case "orcid": return <span className="text-xs font-bold">iD</span>;
    case "researchgate": return <span className="text-xs font-bold">RG</span>;
    default: return null;
  }
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-6">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">{children}</p>
  </div>
);

const Index = () => {
  const about = getAbout();
  const publications = getPublications().slice(0, 4);
  const projects = getProjects().slice(0, 3);

  return (
    <>
      {/* HERO / ABOUT */}
      <section id="about">
        <div className="container py-6 md:py-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-[7rem_1fr] md:grid-cols-[16rem_1fr] items-center gap-5 md:gap-10">
              <img src={portrait} alt={`Portrait of ${about.name}`} className="w-full rounded-2xl object-cover" />
              <div>
                <h1 className="text-2xl md:text-4xl font-bold mb-3">{about.name}</h1>
                <div className="text-sm text-muted-foreground space-y-1 mb-4">
                  <p>{about.role} | {about.affiliation}</p>
                  <p>Guest Investigator | Marine Chemistry &amp; Geochemistry | Woods Hole Oceanographic Institution</p>
                </div>
                <p className="text-lg md:text-2xl leading-snug font-medium text-foreground">{about.tagline}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-6 mb-5">
              {about.interests.map((interest) => <span key={interest} className="sticker">{interest}</span>)}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-full font-semibold">
                <a href={`mailto:${about.email}`}><Mail />{about.email}</a>
              </Button>
              {Object.entries(about.links).map(([key, url]) => (
                <Button key={key} variant="outline" size="icon" asChild aria-label={key} className="rounded-full text-primary">
                  <a href={url} target="_blank" rel="noopener noreferrer">{linkIcon(key)}</a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* About body */}
        <div className="container pb-4">
          <div className="max-w-5xl mx-auto bg-card rounded-3xl p-4 md:p-6 border border-border text-sm [&_p]:my-2 [&_ul]:my-2 [&_li]:my-0">
            
            <Markdown>{about.body}</Markdown>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20">
        <div className="container py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              
              <h2 className="text-2xl md:text-3xl font-display font-bold">Research</h2>
            </div>
            <Link to="/projects" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
              See all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div key={p.slug} className="group block">
                <div className="bg-card rounded-3xl overflow-hidden border border-border transition-all duration-300 h-full flex flex-col">
                  <div className="bg-muted">
                    <img
                      src={p.cover || "/placeholder.svg"}
                      alt={p.title}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-bold mb-3 leading-tight">{p.title}</h3>
                    <p className="text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: p.summary }} />
                    {p.papers && p.papers.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {p.papers.map((paper) => (
                          <a
                            key={paper.url}
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sticker text-xs hover:opacity-80 transition-opacity"
                          >
                            {paper.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section id="publications" className="container py-6 md:py-8 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 max-w-5xl">
          <div>
            
            <h2 className="text-2xl md:text-3xl font-display font-bold">Publications</h2>
          </div>
          <Link to="/publications" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
            See all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="space-y-3 max-w-5xl">
          {publications.map((p) => {
            return (
              <article
                key={p.slug}
                className="block bg-card rounded-2xl p-4 md:p-5 border border-border hover:-translate-y-0.5 hover:border-accent/40 transition-all"
              >
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="sticker text-xs">{p.type}</span>
                  <span className="text-sm font-bold text-muted-foreground">{p.year}</span>
                </div>
                <h3 className="font-display text-sm font-bold leading-tight mb-1"><a href={p.links.doi || p.links.pdf} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{p.title}</a></h3>
                <p className="text-sm text-muted-foreground mb-1">
                  {p.authors.map((a, idx) => {
                    const me = a.includes(about.name.split(" ").pop()!);
                    return (
                      <span key={idx} className={me ? "text-foreground font-semibold" : ""}>
                        {a}{idx < p.authors.length - 1 ? ", " : ""}
                      </span>
                    );
                  })}
                </p>
                <p className="text-sm italic text-muted-foreground">{p.venue}</p>
              <PublicationLinks publication={p} />
              </article>
            );
          })}
        </div>
      </section>

      {/* CV */}
      <section id="cv" className="container py-6 md:py-8 scroll-mt-20">
        <div className="max-w-5xl bg-card rounded-2xl p-5 border border-border flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-1">CV</h2>
            <p className="text-sm text-muted-foreground">Curriculum vitae · December 9, 2026</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild><a href={cvAsset.url} target="_blank" rel="noopener noreferrer">View CV (PDF)</a></Button>
            <Button asChild variant="outline" className="text-primary"><a href={cvAsset.url} download="Olivia-Ahern-CV.pdf"><Download />Download CV</a></Button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-6 md:py-8 scroll-mt-20">
        <div className="max-w-5xl bg-card rounded-2xl p-6 border border-border">
          <SectionLabel>Get in touch</SectionLabel>
          <p className="text-base mb-4 text-muted-foreground font-display max-w-2xl">
            Always open to collaborations, questions, and a good chat about ideas.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Button asChild size="lg" className="rounded-full font-bold squish">
              <a href={`mailto:${about.email}`}>
                <Mail /> {about.email}
              </a>
            </Button>
            {about.location && (
              <span className="sticker">
                <MapPin className="size-4 mr-2" /> {about.location}
              </span>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
