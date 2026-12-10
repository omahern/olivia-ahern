import { FileText, Link as LinkIcon } from "lucide-react";
import type { Publication } from "@/lib/content";
import { ResourceLinks } from "./ResourceLinks";

export const PublicationLinks = ({ publication }: { publication: Publication }) => (
  <>
  <div className="flex flex-wrap gap-3 mt-3 small-text ">
    {[
      { label: "DOI", url: publication.links.doi, icon: LinkIcon },
      { label: publication.links.pdfLabel || "PDF", url: publication.links.pdf, icon: FileText },
      { label: "bioRxiv preprint", url: publication.links.preprint, icon: LinkIcon },
    ].filter((link) => link.url).map(({ label, url, icon: Icon }) => (
      <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary underline underline-offset-4 hover:decoration-2">
        <Icon className="size-3.5" />{label}
      </a>
    ))}
  </div>
  <ResourceLinks code={publication.links.code} data={publication.links.data} />
  </>
);