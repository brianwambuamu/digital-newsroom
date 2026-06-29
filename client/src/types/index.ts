export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'reporter';
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export type MediaType = 'image' | 'video' | 'audio' | 'none';

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary?: string;
  category_id?: number;
  category_name?: string;
  category_slug?: string;
  image_url?: string;
  video_url?: string;
  audio_url?: string;
  media_type: MediaType;
  is_breaking: boolean;
  is_published: boolean;
  author_id: string;
  author_name?: string;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface NewsListResponse {
  articles: NewsArticle[];
  total: number;
  page: number;
  limit: number;
}
