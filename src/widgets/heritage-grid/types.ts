export type HeritageCardColumn = "left" | "center" | "right";
export type HeritageCardVariant = "dark" | "light" | "red";

export type HeritageCardData = {
  id: string;
  title: string;
  mainText: string;
  secondaryText?: string;
  listItems?: readonly string[];
  variant: HeritageCardVariant;
  icon: string;
  column: HeritageCardColumn;
  isLarge?: boolean;
};
