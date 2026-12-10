import { useEffect } from "react";
import { getAbout } from "@/lib/content";

// Preserve existing bookmarks while Google Scholar replaces the publications page.
const Publications = () => {
  const scholar = getAbout().links.scholar;
  useEffect(() => { window.location.replace(scholar); }, [scholar]);
  return <p className="container py-6"><a href={scholar} className="small-text text-primary underline">View publications on Google Scholar</a></p>;
};

export default Publications;
