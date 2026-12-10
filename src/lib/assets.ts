import { publicUrl } from "./content";

/** Exported sites serve bundled copies; Lovable previews retain asset pointers. */
export const assetUrl = (asset: { url: string; original_filename: string }, production = import.meta.env.PROD) =>
  production ? publicUrl(`/media/${asset.original_filename}`) : asset.url;