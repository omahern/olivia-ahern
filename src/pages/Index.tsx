import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, GraduationCap, ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getAbout, getProjects } from "@/lib/content";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";
import portrait from "@/assets/portrait.jpg";
import microscopy from "@/assets/trotula.png";
import { ResearchMedia } from "@/components/ResearchMedia";
import { ResourceLinks } from "@/components/ResourceLinks";

const linkIcon = (key: string) => {
  switch (key) {
    case "scholar": return <GraduationCap className="size-4" />;
    case "github": return <Github className="size-4" />;
    case "twitter": return <Twitter className="size-4" />;
    case "linkedin": return <Linkedin className="size-4" />;
    case "orcid": return <span className="">iD</span>;
    case "researchgate": return <span className="">RG</span>;
    default: return null;
  }
};

const Index = () => {
  const about = getAbout();
  const projects = getProjects().slice(0, 3);

  return (
    <>
      {/* HERO / ABOUT */}
      <section id="about">
        <div className="container py-6 md:py-8">
          <div className="max-w-5xl">
            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] items-center gap-5 md:gap-10">
              <img src={portrait} alt={`Portrait of ${about.name}`} className="w-[180px] rounded-2xl object-cover" />
              <div>
                <h1 className="site-name mb-2">{about.name}</h1>
                <p className="small-text text-muted-foreground mb-3">{about.publicationName}</p>
                <div className="small-text text-muted-foreground space-y-1 mb-4">
                  <p>{about.role} | {about.affiliation}</p>
                  <p>Guest Investigator | Marine Chemistry &amp; Geochemistry | Woods Hole Oceanographic Institution</p>
                </div>
                <p className="body-text text-foreground">{about.tagline}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <a href={`mailto:${about.email}`} className="small-text text-primary underline underline-offset-4">{about.email}</a>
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
          <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-6 bg-card rounded-3xl p-4 md:p-6 border border-border">
            <div className="[&_p]:my-0"><Markdown>{about.body}</Markdown></div>
            <div>
              <h2 className="card-title mb-2">Interests</h2>
              <ul className="space-y-1 small-text text-muted-foreground">{about.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
            </div>
            <div>
              <h2 className="card-title mb-2">Education</h2>
              <ul className="space-y-2 small-text text-muted-foreground">{about.education.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-6 md:py-8" aria-labelledby="questions-title">
        <h2 id="questions-title" className="section-heading mb-5">Central questions</h2>
        <ol className="grid md:grid-cols-3 gap-6">
          {about.questions.map((question, index) => (
            <li key={question} className="flex gap-4 items-start border-t border-border pt-4">
              <span className="site-name text-primary" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <p>{question}</p>
            </li>
          ))}
        </ol>
      </section>

      <img src={microscopy} alt="Diatom and FISH microscopy" className="w-full h-[240px] md:h-[320px] object-cover my-4" />

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20">
        <div className="container py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              
              <h2 className="section-heading">Research</h2>
            </div>
            <Link to="/projects" className="small-text text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
              See all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div key={p.slug} className="group block">
                <div className="bg-card rounded-3xl overflow-hidden border border-border transition-all duration-300 h-full flex flex-col">
                  <div className="bg-muted">
                    <ResearchMedia project={p} />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="card-title mb-3">{p.title}</h3>
                    <p className="text-muted-foreground mb-4 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: p.summary }} />
                    {p.papers && p.papers.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {p.papers.map((paper) => (
                          <a
                            key={paper.url}
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sticker hover:opacity-80 transition-opacity"
                          >
                            {paper.label}
                          </a>
                        ))}
                      </div>
                    )}
                    <ResourceLinks code={p.links.github} data={p.links.data} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE SCHOLAR */}
      <section id="scholar" className="container py-6 md:py-8 scroll-mt-20">
        <a
          href={about.links.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="small-text text-primary inline-flex items-center gap-2 underline underline-offset-4"
        >
          <GraduationCap className="size-4" />View publications on Google Scholar
        </a>
      </section>

      {/* CV */}
      <section id="cv" className="container py-6 md:py-8 scroll-mt-20">
        <div className="max-w-5xl bg-card rounded-2xl p-5 border border-border flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="section-heading mb-1">CV</h2>
            <p className="small-text text-muted-foreground">Curriculum vitae · December 9, 2026</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={cvAsset.url} target="_blank" rel="noopener noreferrer" className="small-text text-primary underline underline-offset-4">View CV (PDF)</a>
            <Button asChild variant="outline" className="text-primary"><a href={cvAsset.url} download="Olivia-Ahern-CV.pdf"><Download />Download CV</a></Button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-6 md:py-8 scroll-mt-20">
        <div className="max-w-5xl bg-card rounded-2xl py-6 border-y border-border">
          <h2 className="section-heading mb-3">Get in touch</h2>
          <p className="mb-4 text-muted-foreground max-w-2xl">
            Always open to collaborations, questions, and a good chat about ideas.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <a href={`mailto:${about.email}`} className="small-text text-primary underline underline-offset-4">{about.email}</a>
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
