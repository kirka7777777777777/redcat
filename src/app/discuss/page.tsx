import type { Metadata } from "next";
import { DiscussPageRedirect } from "./DiscussPageRedirect";

export const metadata: Metadata = {
  title: "Обсудить проект - REDCAT",
  description: "Оставьте заявку и обсудите ваш проект с командой REDCAT.",
};

export default function DiscussPage() {
  return <DiscussPageRedirect />;
}
