export interface ApiCaseService {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  pivot?: {
    case_id: number;
    service_id: number;
    created_at: string;
    updated_at: string;
  };
}

export interface ApiCaseTag {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  pivot?: {
    case_id: number;
    tag_id: number;
    created_at: string;
    updated_at: string;
  };
}

export interface ApiCaseBusinessStatus {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface ApiCasePodcastParticipant {
  name: string;
  role: string;
  image: string;
  sort_order: number;
}

export interface ApiCaseSection {
  id: number;
  name: string;
  reading_time: number;
}

export interface ApiCaseContentBlock {
  slug: string;
  title: string;
  raw_content: string;
}

export interface ApiCase {
  id: number;
  meta_title: string | null;
  meta_description: string | null;
  name: string;
  short_description: string;
  slug: string;
  business_status_id: number | null;
  status_published: "published" | "draft" | "archived";
  content: string | ApiCaseContentBlock[] | null;
  implementation_date: string | null;
  video_url: string | null;
  // API contract uses podcat_url (typo); podcast_url supported when backend adds it
  podcat_url?: string | null;
  podcast_url?: string | null;
  video_preview: string | null;
  case_image?: string | null;
  podcast_participants?: ApiCasePodcastParticipant[];
  created_at: string;
  updated_at: string;
  business_status: ApiCaseBusinessStatus | null;
  services: ApiCaseService[];
  tags: ApiCaseTag[];
  sections?: ApiCaseSection[];
}

export interface ApiCasesResponse {
  cases: ApiCase[];
}

export interface CaseService {
  id: number;
  name: string;
}

export interface CaseTag {
  id: number;
  name: string;
}

export interface CaseBusinessStatus {
  id: number;
  name: string;
}

export interface CasePodcastParticipant {
  name: string;
  role: string;
  image: string;
  sortOrder: number;
}

export interface CaseSection {
  id: number;
  name: string;
  readingTime: number;
  anchorId?: string;
}

export interface CaseContentBlock {
  slug: string;
  title: string;
  rawContent: string;
}

export interface Case {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  content: string | null;
  contentBlocks: CaseContentBlock[];
  metaTitle: string | null;
  metaDescription: string | null;
  status: "published" | "draft" | "archived";
  implementationDate: string | null;
  videoUrl: string | null;
  podcastUrl: string | null;
  videoPreview: string | null;
  caseImage: string | null;
  podcastParticipants: CasePodcastParticipant[];
  businessStatus: CaseBusinessStatus | null;
  services: CaseService[];
  tags: CaseTag[];
  sections: CaseSection[];
  createdAt: string;
  updatedAt: string;
}

export interface CasesListResponse {
  cases: Case[];
}

export interface FilterTag {
  id: number;
  name: string;
}

export interface FilterBusinessStatus {
  id: number;
  name: string;
}

export interface FiltersResponse {
  tags: FilterTag[];
  business_statuses: FilterBusinessStatus[];
}
