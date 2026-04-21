import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/Markdown";
import { getPost } from "@/lib/content";

const Post = () => {
  const { slug = "" } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-display font-semibold mb-4">Post not found</h1>
        <Button asChild variant="outline"><Link to="/writing"><ArrowLeft />Back to writing</Link></Button>
      </div>
    );
  }

  return (
    <article className="container py-12 md:py-16 max-w-3xl">
      <Link to="/writing" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="size-4" /> All writing
      </Link>
      <p className="text-sm text-muted-foreground mb-3">
        {new Date(post.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} · {post.readingTime} min read
      </p>
      <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4 leading-tight">{post.title}</h1>
      <div className="flex flex-wrap gap-1.5 mb-8">
        {post.tags.map((t) => (
          <Link key={t} to={`/writing?tag=${encodeURIComponent(t)}`}>
            <Badge variant="secondary" className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors">{t}</Badge>
          </Link>
        ))}
      </div>
      <Markdown>{post.body}</Markdown>
    </article>
  );
};

export default Post;
