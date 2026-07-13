export type ContentType = "Video" | "Longform" | "Shorts" | "Photo Gallery";
export type ContentItem = { id: string; title: string; type: ContentType; meta: string; rating: string; tags: string[]; palette: string; artwork: string };
export type ContentSection = { title: string; eyebrow?: string; items: ContentItem[] };
