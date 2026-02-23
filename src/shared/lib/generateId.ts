/**
 * Генерирует уникальный id для использования в формах и компонентах.
 * Централизованная реализация для соблюдения DRY.
 */
export function generateId(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 11)}`;
}
