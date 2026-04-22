import { Link } from "react-router-dom";
import { Mail, Github, Twitter, Linkedin, GraduationCap, ArrowRight, Download, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getAbout, getPublications, getProjects, getCV } from "@/lib/content";
import portrait from "@/assets/portrait.jpg";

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

const TAG_COLORS = [
  "bg-primary/15 text-primary border-primary/30",
  "bg-accent/15 text-accent border-accent/30",
  "bg-muted text-foreground border-border",
];
const tagColor = (i: number) => TAG_COLORS[i % TAG_COLORS.length];

const DOT_COLORS: Record<string, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  sun: "bg-sun",
  grape: "bg-grape",
  "sky-bright": "bg-sky-bright",
  "lime-bright": "bg-lime-bright",
};

const SectionLabel = ({ children, color = "primary" }: { children: React.ReactNode; color?: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className={`inline-block size-3 rounded-full ${DOT_COLORS[color] ?? "bg-primary"}`} />
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">{children}</p>
  </div>
);

const Index = () => {
  const about = getAbout();
  const publications = getPublications().slice(0, 4);
  const projects = getProjects().slice(0, 3);
  const cv = getCV();

  return (
    <>
      {/* HERO / ABOUT */}
      <section id="about">
        <div className="container py-24 md:py-36">
          <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center max-w-5xl">
            <div>
              <div className="flex flex-col items-start gap-2 mb-8">
                <span className="sticker bg-card shadow-elegant-sm font-sans text-center">
                  <Sparkles className="size-4 text-primary mr-2" />
                  {about.role} | {about.affiliation}
                </span>
                <span className="sticker bg-card shadow-elegant-sm font-sans text-center">
                  <Sparkles className="size-4 text-primary mr-2" />
                  Guest Investigator | Marine Chemistry & Geochemistry | Woods Hole Oceanographic Institution
                </span>
              </div>
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed mb-10 font-display max-w-3xl">
                {about.tagline}
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {about.interests.map((i, idx) => (
                  <span key={i} className={`sticker ${tagColor(idx)}`}>{i}</span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full font-semibold shadow-elegant-md squish">
                  <a href={`mailto:${about.email}`}>
                    <Mail /> Say hello
                  </a>
                </Button>
                {Object.entries(about.links).map(([k, v]) => (
                  <Button key={k} variant="outline" size="icon" asChild aria-label={k} className="rounded-full size-12 border-2 squish">
                    <a href={v} target="_blank" rel="noopener noreferrer">{linkIcon(k)}</a>
                  </Button>
                ))}
              </div>
            </div>
            <div className="order-first md:order-last flex justify-center">
              <div className="relative w-56 md:w-72 rounded-3xl overflow-hidden border-2 border-foreground/5 shadow-elegant-md bg-muted">
                <img src={portrait} alt={`Portrait of ${about.name}`} className="w-full h-auto object-contain" />
              </div>
            </div>
          </div>
        </div>

        {/* About body */}
        <div className="container pb-24 md:pb-32">
          <div className="max-w-3xl bg-card rounded-3xl p-8 md:p-12 shadow-elegant-sm border-2 border-foreground/5">
            <SectionLabel>About me</SectionLabel>
            <Markdown>{about.body}</Markdown>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section id="publications" className="container py-24 md:py-32 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12 max-w-5xl">
          <div>
            <SectionLabel color="accent">Research</SectionLabel>
            <h2 className="text-5xl md:text-6xl font-display font-bold">Publications</h2>
          </div>
          <Link to="/publications" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
            See all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="space-y-6 max-w-5xl">
          {publications.map((p, i) => (
            <article
              key={p.slug}
              className="bg-card rounded-3xl p-6 md:p-8 border-2 border-foreground/5 shadow-elegant-sm hover:shadow-elegant-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex flex-wrap items-start gap-4 mb-3">
                <span className={`sticker text-xs ${tagColor(i + 1)}`}>{p.type}</span>
                <span className="text-sm font-bold text-muted-foreground">{p.year}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight mb-3">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">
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
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20">
        <div className="container py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <SectionLabel color="primary">Building</SectionLabel>
              <h2 className="text-5xl md:text-6xl font-display font-bold">Projects</h2>
            </div>
            <Link to="/projects" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
              See all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="group block">
                <div className="bg-card rounded-3xl overflow-hidden border-2 border-foreground/5 shadow-elegant-sm group-hover:shadow-elegant-md group-hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  {p.cover && (
                    <div className="aspect-[16/10] bg-muted relative">
                      <img src={p.cover} alt="" className="w-full h-full object-cover" />
                      <span className="absolute top-4 right-4 sticker text-xs bg-card text-foreground">{p.status}</span>
                    </div>
                  )}
                  <div className="p-7 flex flex-col flex-1">
                    {!p.cover && (
                      <span className="sticker text-xs bg-muted text-foreground self-start mb-3">{p.status}</span>
                    )}
                    <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">{p.title}</h3>
                    <p className="text-muted-foreground mb-5 flex-1">{p.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t, idx) => (
                        <span key={t} className={`text-xs px-2.5 py-1 rounded-full border ${tagColor(idx + i)}`}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CV */}
      <section id="cv" className="scroll-mt-20">
        <div className="container py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12 max-w-4xl">
            <div>
              <SectionLabel color="accent">Background</SectionLabel>
              <h2 className="text-5xl md:text-6xl font-display font-bold">CV</h2>
            </div>
            <div className="flex gap-3">
              {cv.pdfUrl && (
                <Button asChild variant="outline" className="rounded-full border-2 squish">
                  <a href={cv.pdfUrl} target="_blank" rel="noopener noreferrer"><Download />PDF</a>
                </Button>
              )}
              <Link to="/cv" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all rounded-full bg-primary/10 px-5 py-2.5 squish">
                Full CV <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-5xl">
            {[
              { title: "Education", items: cv.education, color: "primary" },
              { title: "Positions", items: cv.positions, color: "accent" },
              { title: "Awards", items: cv.awards, color: "primary" },
              { title: "Recent talks", items: cv.talks, color: "accent" },
            ].map((sec) => (
              <div key={sec.title} className="bg-card rounded-3xl p-7 border-2 border-foreground/5 shadow-elegant-sm">
                <div className="flex items-center gap-2 mb-5">
                  <span className={`size-2.5 rounded-full ${DOT_COLORS[sec.color] ?? "bg-primary"}`} />
                  <h3 className="font-display text-xl font-bold">{sec.title}</h3>
                </div>
                <ul className="space-y-4">
                  {sec.items?.slice(0, 3).map((item, i) => (
                    <li key={i}>
                      <p className="font-semibold leading-snug">{item.degree || item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {(item.institution || item.venue) ?? ""}
                        {(item.institution || item.venue) && " · "}
                        <span className="font-medium">{item.year}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-24 md:py-32 scroll-mt-20">
        <div className="max-w-4xl bg-card rounded-[2.5rem] p-10 md:p-16 shadow-elegant-sm border-2 border-foreground/5">
          <SectionLabel color="primary">Get in touch</SectionLabel>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-[0.95]">
            Let's talk research.
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-muted-foreground font-display max-w-2xl">
            Always open to collaborations, questions, and a good chat about ideas.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Button asChild size="lg" className="rounded-full font-bold squish shadow-elegant-md">
              <a href={`mailto:${about.email}`}>
                <Mail /> {about.email}
              </a>
            </Button>
            {about.location && (
              <span className="sticker bg-muted text-foreground">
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
