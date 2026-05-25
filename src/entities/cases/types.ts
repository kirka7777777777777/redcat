// ============================================================================
// API Response Types (как приходит с бэкенда)
// ============================================================================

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

export interface ApiCase {
  id: number;
  meta_title: string | null;
  meta_description: string | null;
  name: string;
  short_description: string;
  slug: string;
  business_status_id: number | null;
  status_published: "published" | "draft" | "archived";
  content: string;
  implementation_date: string | null;
  video_url: string | null;
  /**
   * В Swagger-контракте бэкенда поле называется именно `podcat_url`
   * (с опечаткой). Поддерживаем оба варианта: при появлении правильного
   * `podcast_url` на стороне API код продолжит работать.
   */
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

// ============================================================================
// Normalized Types (как используем на фронте)
// ============================================================================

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
}

export interface Case {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  content: string;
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

// ============================================================================
// Filters
// ============================================================================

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
