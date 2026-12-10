import { Code, Database } from "lucide-react";

const isReal = (url?: string) => Boolean(url && !url.startsWith("#"));

export const ResourceLinks = ({ code, data }: { code?: string; data?: string }) => {
  if (!isReal(code) && !isReal(data)) return null;
  return (
  <div className="small-text flex flex-wrap gap-3 mt-3">
    {[
      { label: "Code", url: code, Icon: Code },
      { label: "Data", url: data, Icon: Database },
    ].filter(({ url }) => isReal(url)).map(({ label, url, Icon }) => {
      const className = "inline-flex items-center gap-1.5 text-primary underline underline-offset-4";
      return (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={className}><Icon className="size-3.5" />{label}</a>
      );
    })}
  </div>
);
};
