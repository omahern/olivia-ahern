import { Code, Database } from "lucide-react";

export const ResourceLinks = ({ code, data }: { code?: string; data?: string }) => (
  <div className="small-text flex flex-wrap gap-3 mt-3">
    {[
      { label: "Code", url: code, Icon: Code },
      { label: "Data", url: data, Icon: Database },
    ].map(({ label, url, Icon }) => {
      const ready = Boolean(url && !url.startsWith("#"));
      const className = "inline-flex items-center gap-1.5 text-primary underline underline-offset-4";
      return ready ? (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={className}><Icon className="size-3.5" />{label}</a>
      ) : (
        <button key={label} disabled title={`${label} URL to be added`} className={`${className} cursor-not-allowed`}><Icon className="size-3.5" />{label}</button>
      );
    })}
  </div>
);