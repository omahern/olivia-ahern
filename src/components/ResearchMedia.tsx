import { publicUrl, type Project } from "@/lib/content";
import trophicMovie from "@/assets/trophic-cascades.mp4.asset.json";
import chemostatMovie from "@/assets/chemostat-sip.mp4.asset.json";

const videos: Record<string, string> = { trophic: trophicMovie.url, chemostat: chemostatMovie.url };

export const ResearchMedia = ({ project, natural = false }: { project: Project; natural?: boolean }) =>
  project.video && videos[project.video] ? (
    <video
      aria-label={`${project.title} movie`}
      src={videos[project.video]}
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
