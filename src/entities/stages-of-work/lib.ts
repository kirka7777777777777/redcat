import type { StagesOfWorkItem } from "./types";

export type WorkStagesViewItem = {
  id: number;
  title: string;
  description: string;
};

export function mapStagesOfWorkForView(
  items: StagesOfWorkItem[]
): WorkStagesViewItem[] {
  return items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.content?.trim() ?? "",
  }));
}
