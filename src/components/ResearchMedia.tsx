import { publicUrl, type Project } from "@/lib/content";
import trophicMovie from "@/assets/trophic-cascades.mp4.asset.json";
import chemostatMovie from "@/assets/chemostat-sip.mp4.asset.json";
import sipFigure from "@/assets/sip-methods-figure.svg.asset.json";
import { assetUrl } from "@/lib/assets";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const videos = { trophic: trophicMovie, chemostat: chemostatMovie };
const figures = { "sip-figure": sipFigure };

const naturalMedia = "w-full h-auto max-h-[300px] object-contain";

export const ResearchMedia = ({ project, natural = false }: { project: Project; natural?: boolean }) => {
  const [paused, setPaused] = useState(true);
  const figure = project.image ? figures[project.image as keyof typeof figures] : undefined;
  if (figure) {
    const src = assetUrl(figure);
    return (
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="block w-full cursor-zoom-in"
            aria-label={`Open the ${project.title} figure full size`}
          >
            <img
              src={src}
              alt={`${project.title} figure`}
              className={natural ? naturalMedia : "w-full h-auto"}
            />
          </button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined} className="w-[96vw] max-w-[96vw] p-2 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-lg">{project.title}</DialogTitle>
          </DialogHeader>
          <div className="max-h-[75vh] overflow-auto">
            <img
              src={src}
              alt={`${project.title} figure`}
              className="h-auto max-h-[75vh] w-[160vw] max-w-none object-contain sm:w-full"
            />
          </div>
        </DialogContent>
      </Dialog>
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
      className={natural ? naturalMedia : "w-full aspect-[16/9] object-cover bg-muted"}
    />
  ) : (
    <img src={project.cover || publicUrl("/placeholder.svg")} alt={project.title} className={natural ? naturalMedia : "w-full aspect-[16/9] object-cover"} />
  );
};
