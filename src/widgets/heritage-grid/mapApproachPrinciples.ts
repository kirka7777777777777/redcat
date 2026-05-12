import type { ApproachPrinciple } from "@/entities/approach";
import circlesIcon from "@/shared/assets/images/approach/circles.svg?url";
import flashIcon from "@/shared/assets/images/approach/flash-icon.svg?url";
import flowerIcon from "@/shared/assets/images/approach/flower-icon.svg?url";
import plateIcon from "@/shared/assets/images/approach/plate.svg?url";
import squaresIcon from "@/shared/assets/images/approach/squares.svg?url";
import type { HeritageCardData } from "./types";

const LAYOUTS: Omit<HeritageCardData, "title" | "mainText" | "secondaryText" | "listItems">[] =
  [
    {
      id: "legacy",
      variant: "dark",
      icon: plateIcon,
      column: "left",
    },
    {
      id: "honesty",
      variant: "light",
      icon: flowerIcon,
      column: "left",
    },
    {
      id: "docs",
      variant: "light",
      icon: flashIcon,
      column: "center",
    },
    {
      id: "responsibility",
      variant: "light",
      icon: circlesIcon,
      column: "center",
    },
    {
      id: "analysis",
      variant: "red",
      icon: squaresIcon,
      column: "right",
      isLarge: true,
    },
  ];

/** Убирает хвост из цифр в заголовке из CMS (например «…НАСЛЕДИЕ1»). */
export function cleanPrincipleTitle(title: string): string {
  return title.replace(/\d+$/u, "").trim();
}

/** Убирает теги и лишние пробелы из текста принципа (если CMS отдаёт HTML). */
function stripTagsForCard(raw: string): string {
  return raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function parsePrincipleBody(raw: string): Pick<
  HeritageCardData,
  "mainText" | "secondaryText" | "listItems"
> {
  const text = stripTagsForCard(raw);
  if (!text) return { mainText: "" };

  const blocks = text
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length >= 2) {
    const mainText = blocks[0];
    const tail = blocks.slice(1).join("\n\n").trim();
    const lines = tail.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const allQuestions = lines.length >= 2 && lines.every((l) => l.endsWith("?"));
    if (allQuestions) {
      return { mainText, listItems: lines };
    }
    return { mainText, secondaryText: tail };
  }

  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);
  const firstQuestionIdx = lines.findIndex((l, i) => i > 0 && l.endsWith("?"));
  const candidateQuestions =
    firstQuestionIdx > 0 ? lines.slice(firstQuestionIdx) : [];
  if (
    candidateQuestions.length >= 2 &&
    candidateQuestions.every((l) => l.endsWith("?"))
  ) {
    return {
      mainText: lines.slice(0, firstQuestionIdx).join(" "),
      listItems: candidateQuestions,
    };
  }

  return { mainText: text };
}

export function mapApproachPrinciplesToHeritageCards(
  principles: ApproachPrinciple[]
): HeritageCardData[] {
  const count = Math.min(principles.length, LAYOUTS.length);

  return principles.slice(0, count).map((p, index) => {
    const layout = LAYOUTS[index]!;
    const body = parsePrincipleBody(p.content ?? "");
    return {
      ...layout,
      id: `${layout.id}-${index}`,
      title: cleanPrincipleTitle(p.title ?? ""),
      ...body,
    };
  });
}
