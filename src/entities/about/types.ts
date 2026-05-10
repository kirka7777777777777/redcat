export interface AboutPhilosophyItem {
  title: string;
  content: string;
}

export interface AboutValueItem {
  image: string;
  title: string;
  content: string;
}

export interface AboutPageData {
  id: number;
  meta_title: string;
  meta_description: string;
  intro_subtitle: string;
  story_image_url: string;
  story_image_2_url: string;
  story_content: string;
  philosophy_content: AboutPhilosophyItem[];
  quote_text: string;
  who_we_are_content: string;
  why_exactly_content: string;
  values_content: AboutValueItem[];
}
