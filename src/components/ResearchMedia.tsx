import { publicUrl, type Project } from "@/lib/content";
import trophicMovie from "@/assets/trophic-cascades.mp4.asset.json";
import chemostatMovie from "@/assets/chemostat-sip.mp4.asset.json";
import chemostatFigure from "@/assets/chemostat-sip-figure.jpg.asset.json";
import { assetUrl } from "@/lib/assets";
import { useState } from "react";

const videos = { trophic: trophicMovie, chemostat: chemostatMovie };
const figures = { "chemostat-figure": chemostatFigure };

export const ResearchMedia = ({ project, natural = false }: { project: Project; natural?: boolean }) => {
  const [paused, setPaused] = useState(true);
  const figure = project.image ? figures[project.image as keyof typeof figures] : undefined;
  if (figure) {
    return (
      <img
        src={assetUrl(figure)}
        alt={`${project.title} figure`}
        className={natural ? "w-auto max-w-full max-h-[260px] h-auto rounded-lg" : "w-full h-auto bg-white"}
      />
    );
  }
  const movie = videos[project.video as keyof typeof videos];
  return movie ? (
    <video
      aria-label={`${project.title} movie`}
      src={assetUrl(movie)}
      poster={publicUrl(`/media/${movie.original_filename.replace(/\.mp4$/, ".jpg")}`)}
      controls={paused}
      onPlay={() => setPaused(false)}
      onPause={() => setPaused(true)}
      autoPlay
      loop
      playsInline
      muted
      preload="metadata"
      className={natural ? "w-auto max-w-full max-h-[260px] h-auto rounded-lg" : "w-full aspect-[16/9] object-cover bg-muted"}
    />
  ) : (
    <img src={project.cover || publicUrl("/placeholder.svg")} alt={project.title} className={natural ? "w-auto max-w-full max-h-[260px] h-auto rounded-lg" : "w-full aspect-[16/9] object-cover"} />
  );
};
