import { useMemo, useState } from "react";
import { Search, FileText, Link as LinkIcon, Code, Copy, Check, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getAbout, getPublications, type Publication } from "@/lib/content";
import { toast } from "sonner";

const TYPES = ["All", "Journal", "Conference", "Preprint", "Workshop"];

const PubItem = ({ pub, myName }: { pub: Publication; myName: string }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const lastName = myName.split(" ").pop()!;

  const copyBibtex = () => {
    if (!pub.links.bibtex) return;
    navigator.clipboard.writeText(pub.links.bibtex);
    setCopied(true);
    toast.success("BibTeX copied");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="py-6 border-b border-border last:border-0">
      <h3 className="font-display text-lg font-semibold leading-snug mb-1">{pub.title}</h3>
      <p className="text-sm text-muted-foreground mb-1">
        {pub.authors.map((a, i) => (
          <span key={i}>
            {a.includes(lastName) || a === myName ? <strong className="text-foreground">{a}</strong> : a}
            {i < pub.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>
      <p className="text-sm text-muted-foreground mb-3">
        <em>{pub.venue}</em> · {pub.year} · <span className="text-accent">{pub.type}</span>
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {pub.links.pdf && <Button size="sm" variant="outline" asChild><a href={pub.links.pdf} target="_blank" rel="noopener noreferrer"><FileText />PDF</a></Button>}
        {pub.links.arxiv && <Button size="sm" variant="outline" asChild><a href={pub.links.arxiv} target="_blank" rel="noopener noreferrer"><LinkIcon />arXiv</a></Button>}
        {pub.links.doi && <Button size="sm" variant="outline" asChild><a href={pub.links.doi} target="_blank" rel="noopener noreferrer"><LinkIcon />DOI</a></Button>}
        {pub.links.code && <Button size="sm" variant="outline" asChild><a href={pub.links.code} target="_blank" rel="noopener noreferrer"><Code />Code</a></Button>}
        {pub.links.bibtex && (
          <Button size="sm" variant="outline" onClick={copyBibtex}>
            {copied ? <Check /> : <Copy />}BibTeX
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={() => setOpen((o) => !o)}>
          <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
          Abstract
        </Button>
      </div>
      {open && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-3xl animate-fade-in">
          {pub.abstract}
        </p>
      )}
    </article>
  );
};

const Publications = () => {
  const about = getAbout();
  const all = useMemo(() => getPublications(), []);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [tag, setTag] = useState<string | null>(null);

  const allTags = useMemo(() => Array.from(new Set(all.flatMap((p) => p.tags))).sort(), [all]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return all.filter((p) => {
      if (type !== "All" && p.type !== type) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.authors.join(" ").toLowerCase().includes(q) ||
        p.tags.join(" ").toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q)
      );
    });
  }, [all, query, type, tag]);

  const grouped = useMemo(() => {
    const map = new Map<number, Publication[]>();
    filtered.forEach((p) => {
      if (!map.has(p.year)) map.set(p.year, []);
      map.get(p.year)!.push(p);
    });
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  return (
    <div className="container py-12 md:py-16 max-w-4xl">
      <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Publications</h1>
      <p className="text-muted-foreground mb-8">{all.length} entries</p>

      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search title, author, venue, keyword…"
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                type === t ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-secondary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTag(null)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                !tag ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border hover:bg-secondary"
              }`}
            >
              All tags
            </button>
            {allTags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t === tag ? null : t)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  tag === t ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border hover:bg-secondary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {grouped.length === 0 && (
        <p className="text-muted-foreground text-center py-12">No publications match these filters.</p>
      )}

      {grouped.map(([year, pubs]) => (
        <section key={year} className="mb-10">
          <h2 className="text-2xl font-display font-semibold mb-2 text-accent">{year}</h2>
          <div>
            {pubs.map((p) => (
              <PubItem key={p.slug} pub={p} myName={about.name} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Publications;
