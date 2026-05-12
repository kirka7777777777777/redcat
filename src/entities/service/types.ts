/** Тег услуги в списке (`GET /api/service`). */
export interface ServiceTag {
  id: number;
  name: string;
}

/** Элемент списка услуг (`GET /api/service`). */
export interface ServiceListItem {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
  short_description: string;
  tags: ServiceTag[];
}

/** Полная карточка услуги (`GET /api/service/:slug`). */
export interface Service {
  id: number;
  name: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  short_description: string;
  content: string;
  sort_order: number;
  status_published: "published" | "draft";
  created_at: string;
  updated_at: string;
}

export interface ServicesResponse {
  services: ServiceListItem[];
}
