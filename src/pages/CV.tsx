import { useEffect } from "react";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";

// Keep existing /cv bookmarks useful without maintaining a duplicate CV page.
const CV = () => {
  useEffect(() => { window.location.replace(cvAsset.url); }, []);
  return <p className="container py-6"><a href={cvAsset.url} className="text-primary underline">Open CV (PDF)</a></p>;
};

export default CV;
