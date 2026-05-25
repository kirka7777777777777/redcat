export interface ServiceTag {
  id: number;
  name: string;
}

export interface ServiceSection {
  id: number;
  name: string;
  reading_time: number;
}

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
  tags?: ServiceTag[];
  sections?: ServiceSection[];
}

export interface ServicesResponse {
  services: Service[];
}
