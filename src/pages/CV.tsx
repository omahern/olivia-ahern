import { useEffect } from "react";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";
import { assetUrl } from "@/lib/assets";

const cvUrl = assetUrl(cvAsset);

// Keep existing /cv bookmarks useful without maintaining a duplicate CV page.
const CV = () => {
  useEffect(() => { window.location.replace(cvUrl); }, []);
  return <p className="container py-6"><a href={cvUrl} className="text-primary underline">Open CV (PDF)</a></p>;
};

export default CV;
