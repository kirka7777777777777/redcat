"use client";

import { useEffect } from "react";
import { useDiscussModalStore } from "@/shared/lib";
import { useBodyScrollLock } from "@/widgets/header/useBodyScrollLock";
import { DiscussModal } from "./DiscussModal";

export function DiscussModalRoot() {
  const isOpen = useDiscussModalStore((s) => s.isOpen);
  const close = useDiscussModalStore((s) => s.close);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  return <DiscussModal isOpen={isOpen} onClose={close} />;
}
