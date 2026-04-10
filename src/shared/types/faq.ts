export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface FAQResponse {
  data: FAQItem[];
}
