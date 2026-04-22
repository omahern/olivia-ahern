import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCV, type CVEntry } from "@/lib/content";

const renderAuthors = (authors: string, presenter?: string) => {
  if (!presenter) return authors;
  const parts = authors.split(/(,\s*)/);
  return parts.map((part, idx) =>
    part.trim() === presenter
      ? <strong key={idx} className="font-semibold text-foreground">{part}</strong>
      : <span key={idx}>{part}</span>
  );
};

const Section = ({ title, items }: { title: string; items: CVEntry[] }) => {
  if (!items || items.length === 0) return null;
  return (
    <section className="mb-6">
      <h2 className="text-xl font-display font-semibold mb-2 text-accent">{title}</h2>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="grid grid-cols-[6rem_1fr] gap-3 md:gap-4">
            <span className="text-sm text-muted-foreground">{item.year}</span>
            <div className="text-sm leading-snug">
              <p className="font-medium">{item.degree || item.title}</p>
              {item.authors && (
                <p className="text-muted-foreground">{renderAuthors(item.authors, item.presenter)}</p>
              )}
              {(item.institution || item.venue) && (
                <p className="text-muted-foreground">{item.institution || item.venue}</p>
              )}
              {item.note && <p className="text-muted-foreground italic">{item.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

const CV = () => {
  const cv = getCV();
  return (
    <div className="container py-6 md:py-8 max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-semibold">Curriculum Vitae</h1>
        </div>
        {cv.pdfUrl && (
          <Button asChild>
            <a href={cv.pdfUrl} target="_blank" rel="noopener noreferrer"><Download />Download PDF</a>
          </Button>
        )}
      </div>

      <Section title="Education" items={cv.education} />
      <Section title="Experience" items={cv.positions} />
      <Section title="Honors and Awards" items={cv.awards} />
      <Section title="Presentations" items={cv.talks} />
      <Section title="Teaching" items={cv.teaching} />
      <Section title="Service" items={cv.service} />
    </div>
  );
};

export default CV;
