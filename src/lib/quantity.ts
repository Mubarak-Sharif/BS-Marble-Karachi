// Shared quantity rules for every sqft input on BS Marble.
// While a customer is typing, the box may be empty. The value is
// only clamped when they leave the box or place the order, so
// clearing the box and typing 50 can never become 150.
export const MAX_QUANTITY_SQFT = 100000;

export function parseQuantityInput(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function isValidQuantity(value: string): boolean {
  const parsed = parseQuantityInput(value);
  return parsed !== null && parsed >= 1 && parsed <= MAX_QUANTITY_SQFT;
}

export function clampQuantity(value: number, fallback = 1): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(MAX_QUANTITY_SQFT, Math.max(1, Math.round(value)));
}

export function clampQuantityInput(value: string, fallback = 1): number {
  const parsed = parseQuantityInput(value);
  return parsed === null ? fallback : clampQuantity(parsed, fallback);
}
