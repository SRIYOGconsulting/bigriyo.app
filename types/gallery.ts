export type GalleryTab = "all" | "featured" | "popular" | "general";

export interface GalleryItem {
  id: number;
  alt: string;
  src: string;
}
