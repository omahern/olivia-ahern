import { Link, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { getPosts } from "@/lib/content";

const Writing = () => {
  const posts = getPosts();
  const [params, setParams] = useSearchParams();
  const activeTag = params.get("tag");

  const allTags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts]);
  const filtered = activeTag ? posts.filter((p) => p.tags.includes(activeTag)) : posts;

  return (
    <div className="container py-12 md:py-16 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Writing</h1>
      <p className="text-muted-foreground mb-8">Notes, essays, and longer pieces.</p>

      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setParams({})}
          className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
            !activeTag ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-secondary"
          }`}
        >
          All
        </button>
        {allTags.map((t) => (
          <button
            key={t}
            onClick={() => setParams({ tag: t })}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              activeTag === t ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-secondary"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((p) => (
          <Link key={p.slug} to={`/writing/${p.slug}`} className="block group">
            <article className="border-b border-border pb-8">
              <p className="text-sm text-muted-foreground mb-2">
                {new Date(p.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} · {p.readingTime} min read
              </p>
              <h2 className="font-display text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">{p.title}</h2>
              <p className="text-muted-foreground mb-3">{p.excerpt}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Writing;
