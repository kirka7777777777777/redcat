export interface ContactHintItem {
  content: string;
}

export interface ContactPageData {
  id: number;
  meta_title: string;
  meta_description: string;
  intro_content: string;
  email_content: string;
  telegram_content: string;
  hint_content: ContactHintItem[];
  quote_image_url: string;
  quote_image_caption: string;
  quote_content: string;
  created_at: string;
  updated_at: string;
}
