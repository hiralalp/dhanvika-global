// lib/types.ts
export interface WPPost {
    id: number;
    slug: string;
    date: string;
    title: { rendered: string };
    excerpt: { rendered: string };
    content: { rendered: string };
    _embedded?: {
      'wp:featuredmedia'?: { source_url: string }[];
    };
  }
  