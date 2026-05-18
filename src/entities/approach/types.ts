export interface ApproachQuoteBlock {
  image_url: string;
  picture_text: string;
  content: string;
}

export interface ApproachPrinciple {
  title: string;
  content: string;
}

export interface ApproachPageData {
  id: number;
  hero_block: string;
  principles: ApproachPrinciple[];
  quote_block?: ApproachQuoteBlock | null;
}
