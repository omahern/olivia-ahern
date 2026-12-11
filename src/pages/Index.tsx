import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, GraduationCap, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getAbout, getProjects } from "@/lib/content";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";
import bannerAsset from "@/assets/antarctic-banner-hawsehole.jpg.asset.json";
import bannerMobileAsset from "@/assets/antarctic-banner-porthole-phone-tall.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

const cvUrl = assetUrl(cvAsset);
const bannerUrl = assetUrl(bannerAsset);
const bannerMobileUrl = assetUrl(bannerMobileAsset);
import portrait from "@/assets/portrait.jpg";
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
  const projects = getProjects();

  return (
    <>
      {/* BANNER */}
      <section aria-label="Antarctic fieldwork" className="w-full overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet={bannerMobileUrl} />
          <img
            src={bannerUrl}
            alt="Polar sea ice and distant snow-covered land seen through a ship's hawsehole in Antarctica"
            className="w-full h-[359px] md:h-[340px] object-cover object-center"
          />
        </picture>
      </section>

      {/* HERO / ABOUT */}
      <section id="about" className="py-10 md:py-12">
        <div className="container">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[320px_auto] md:justify-center justify-items-center md:justify-items-start items-center gap-5 md:gap-10 text-center md:text-left">
            <img src={portrait} alt={`Portrait of ${about.name}`} className="w-full max-w-md md:w-80 h-auto object-contain" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{about.name}</h1>
              <div className="text-lg text-muted-foreground space-y-1 mb-4">
                <p>{about.role} | {about.affiliation}</p>
                <p>Guest Investigator | MC&amp;G | WHOI</p>
              </div>
              <p className="text-xl text-foreground">{about.tagline}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-5">
                <a href={`mailto:${about.email}`} className="small-text text-primary underline underline-offset-4 w-full md:w-auto">{about.email}</a>
                {Object.entries(about.links).map(([key, url]) => (
                  <Button key={key} variant="outline" size="icon" asChild aria-label={key} className="rounded-full text-primary">
                    <a href={url} target="_blank" rel="noopener noreferrer">{linkIcon(key)}</a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME + INTERESTS / EDUCATION */}
      <section id="about-me" className="container py-10 md:py-12" aria-labelledby="about-title">
        <div className="grid md:grid-cols-[2fr_1fr] gap-8 md:gap-12">
          <div>
            <h2 id="about-title" className="section-heading mb-4">About me</h2>
            <div className="[&_p]:my-0"><Markdown>{about.body}</Markdown></div>
          </div>
          <div className="space-y-6">
            <section aria-labelledby="interests-title">
              <h2 id="interests-title" className="text-sm font-semibold uppercase tracking-wide text-accent mb-2">Interests</h2>
              <ul className="space-y-1">{about.interests.map((interest) => <li className="text-base text-foreground" key={interest}>{interest}</li>)}</ul>
            </section>
            <section aria-labelledby="education-title">
              <h2 id="education-title" className="text-sm font-semibold uppercase tracking-wide text-accent mb-2">Education</h2>
              <ul className="space-y-1">{about.education.map((entry) => <li className="text-base text-foreground" key={entry}>{entry}</li>)}</ul>
            </section>
          </div>
        </div>
      </section>

      {/* RESEARCH QUESTIONS */}
      <section id="research-questions" className="bg-secondary py-10 md:py-12" aria-labelledby="questions-title">
        <div className="container">
          <h2 id="questions-title" className="section-heading mb-4">Research questions</h2>
          <ol className="space-y-4 max-w-3xl" aria-labelledby="questions-title">
            {about.questions.map((question, index) => (
              <li key={question} className="flex gap-4 items-baseline">
                <span className="text-base font-semibold text-accent shrink-0 w-8" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-lg leading-relaxed flex-1">{question}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20 py-10 md:py-12">
        <div className="container">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="section-heading">Research projects</h2>
            <Link to="/projects" className="small-text text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-secondary px-5 py-2.5 squish whitespace-nowrap">
              See all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="space-y-6 md:space-y-8">
            {projects.map((p, i) => (
              <article key={p.slug} className="border bg-card p-5 md:p-8">
                <div className={`grid gap-4 md:gap-8 items-center ${i % 2 === 0 ? "md:grid-cols-[42%_1fr]" : "md:grid-cols-[1fr_42%]"}`}>
                  <figure className={`flex md:justify-center ${i % 2 === 0 ? "" : "md:order-2"}`}>
                    <ResearchMedia project={p} natural />
                  </figure>
                  <div>
                    <h3 className="card-title mb-3">{p.title}</h3>
                    <p className="text-muted-foreground mb-3 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: p.summary }} />
                    {p.papers && p.papers.length > 0 && (
                      <p className="small-text">
                        {p.papers.map((paper, i) => (
                          <span key={paper.url}>
                            {i > 0 && <span className="text-muted-foreground mx-2">·</span>}
                            <a href={paper.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{paper.label}</a>
                          </span>
                        ))}
                      </p>
                    )}
                    <ResourceLinks code={p.links.github} data={p.links.data} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CV */}
      <section id="cv" className="container py-10 md:py-12 scroll-mt-20 border-t border-border">
        <div className="max-w-5xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="section-heading mb-1">CV</h2>
            <p className="text-muted-foreground">Curriculum vitae · December 9, 2026</p>
            <p className="small-text text-muted-foreground mt-1">{about.publicationName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={about.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="small-text text-primary inline-flex items-center gap-2 underline underline-offset-4"
            >
              <GraduationCap className="size-4" />Google Scholar
            </a>
            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="small-text text-primary underline underline-offset-4">View CV (PDF)</a>
            <Button asChild variant="outline" className="text-primary"><a href={cvUrl} download="Olivia-Ahern-CV.pdf"><Download />Download CV</a></Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
