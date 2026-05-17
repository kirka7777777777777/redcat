"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDiscussModalStore } from "@/shared/lib";

export function DiscussPageRedirect() {
  const router = useRouter();
  const openDiscussModal = useDiscussModalStore((s) => s.open);

  useEffect(() => {
    openDiscussModal();

    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }

    router.replace("/");
  }, [openDiscussModal, router]);

  return null;
}
