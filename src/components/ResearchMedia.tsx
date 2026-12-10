import type { Project } from "@/lib/content";
import movie from "@/assets/trophic-cascades.mp4.asset.json";

export const ResearchMedia = ({ project }: { project: Project }) =>
  project.slug === "grammar-induction" ? (
    <video
      aria-label="Trophic Cascades movie"
      src={movie.url}
      autoPlay
      loop
      playsInline
      muted
      preload="metadata"
      className="w-full h-[280px] object-cover bg-muted"
    />
  ) : (
    <img src={project.cover || "/placeholder.svg"} alt={project.title} className="w-full h-[280px] object-cover" />
  );