"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useDiscussModalStore } from "@/shared/lib";

type OpenDiscussButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function OpenDiscussButton({ children, onClick, type = "button", ...props }: OpenDiscussButtonProps) {
  const openDiscussModal = useDiscussModalStore((s) => s.open);

  return (
    <button
      type={type}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          openDiscussModal();
        }
      }}
    >
      {children}
    </button>
  );
}
