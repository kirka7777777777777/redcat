import whiteIcon from "@/shared/assets/images/white-icon.svg?url";
import redIcon2 from "@/shared/assets/images/red-icon-2.svg?url";
import pattern1 from "@/shared/assets/images/pattern-1.svg?url";

/**
 * Маппинг иконок для бизнес-статусов
 * Ключ - ID статуса из бэкенда
 * Значение - URL иконки
 *
 * Соответствие:
 * - "Передан в инхауз" (ID 6) → pattern-1.svg (красный паттерн из StatsBlock)
 * - "Зарегистрирован в Минцифры" (ID 7) → whiteIcon (как "ПАРТНЁРСТВО БЕЗ ГРАНИЦ")
 * - "Сложная разработка" (ID 5) → redIcon2 (как "ЦЕЛОСТНОСТЬ ПРОЦЕССА")
 */
export const BUSINESS_STATUS_ICONS: Record<number, string> = {
  // ID 5: "Сложная разработка" → иконка как у "ЦЕЛОСТНОСТЬ ПРОЦЕССА" (белая)
  5: redIcon2,

  // ID 6: "Передан в инхауз" → pattern-1.svg (красный паттерн из StatsBlock)
  6: pattern1,

  // ID 7: "Зарегистрирован в Минцифры" → иконка как у "ПАРТНЁРСТВО БЕЗ ГРАНИЦ" (белая)
  7: whiteIcon,
};

/**
 * Получить иконку для бизнес-статуса
 * @param statusId - ID статуса из бэкенда
 * @returns URL иконки или null если не найдено
 */
export function getBusinessStatusIcon(statusId: number | undefined): string | null {
  if (statusId === undefined) return null;
  return BUSINESS_STATUS_ICONS[statusId] || null;
}
