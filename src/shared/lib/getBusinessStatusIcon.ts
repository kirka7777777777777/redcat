import whiteIcon from "@/shared/assets/images/white-icon.svg?url";
import redIcon2 from "@/shared/assets/images/red-icon-2.svg?url";
import pattern1 from "@/shared/assets/images/pattern-1.svg?url";


export const BUSINESS_STATUS_ICONS: Record<number, string> = {
  
  5: redIcon2,

  
  6: pattern1,

  
  7: whiteIcon,
};


export function getBusinessStatusIcon(statusId: number | undefined): string | null {
  if (statusId === undefined) return null;
  return BUSINESS_STATUS_ICONS[statusId] || null;
}
