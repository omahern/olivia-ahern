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
    <section className="mb-10">
      <h2 className="text-2xl font-display font-semibold mb-4 text-accent">{title}</h2>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="grid grid-cols-[7rem_1fr] gap-4 md:gap-6">
            <span className="text-sm text-muted-foreground pt-0.5">{item.year}</span>
            <div className="text-sm">
              <p className="font-medium">{item.degree || item.title}</p>
              {item.authors && (
                <p className="text-muted-foreground">{renderAuthors(item.authors, item.presenter)}</p>
              )}
              {(item.institution || item.venue) && (
                <p className="text-muted-foreground">{item.institution || item.venue}</p>
              )}
              {item.note && <p className="text-muted-foreground mt-1 italic">{item.note}</p>}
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
    <div className="container py-12 md:py-16 max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-semibold mb-3">Curriculum Vitae</h1>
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
