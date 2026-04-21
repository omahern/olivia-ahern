import { useState } from "react";
import { Mail, MapPin, Github, Twitter, Linkedin, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getAbout } from "@/lib/content";

const iconFor = (k: string) => {
  switch (k) {
    case "scholar": return <GraduationCap className="size-4" />;
    case "github": return <Github className="size-4" />;
    case "twitter": return <Twitter className="size-4" />;
    case "linkedin": return <Linkedin className="size-4" />;
    case "orcid": return <span className="text-xs font-bold">iD</span>;
    default: return null;
  }
};

const Contact = () => {
  const about = getAbout();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const mailto = `mailto:${about.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="container py-12 md:py-16 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Get in touch</h1>
      <p className="text-muted-foreground mb-10">
        I'm happy to hear from researchers, students, and curious folks. The fastest way to reach me is email.
      </p>

      <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
        <aside className="space-y-4">
          <a href={`mailto:${about.email}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
            <Mail className="size-4 text-accent" /> {about.email}
          </a>
          {about.location && (
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="size-4 text-accent" /> {about.location}
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-2">
            {Object.entries(about.links).map(([k, v]) => (
              <Button key={k} variant="outline" size="icon" asChild aria-label={k}>
                <a href={v} target="_blank" rel="noopener noreferrer">{iconFor(k)}</a>
              </Button>
            ))}
          </div>
        </aside>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body">Message</Label>
            <Textarea id="body" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Say hello…" rows={8} />
          </div>
          <Button type="submit"><Mail />Send via email</Button>
          <p className="text-xs text-muted-foreground">This opens your email client — no data is sent through this site.</p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
