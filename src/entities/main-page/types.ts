export interface MainPageAdvantage {
  image: string;
  title: string;
  content: string;
}

export interface MainPageData {
  id: number;
  meta_title: string;
  meta_description: string;
  hero_subtitle: string;
  advantages: MainPageAdvantage[];
  image_block_photo_1_url: string;
  image_block_photo_2_url: string;
  image_block_caption: string;
}
