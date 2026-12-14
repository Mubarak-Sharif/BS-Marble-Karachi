export interface MarbleEstimateInput {
  length: number | string;
  width: number | string;
  rooms: number | string;
  wastagePercent: number | string;
  pricePerSqft: number | string;
}

const nonNegative = (value: number | string) => Math.max(0, Number(value) || 0);

export function calculateMarbleEstimate(input: MarbleEstimateInput) {
  const rooms = Math.max(1, Number(input.rooms) || 1);
  const wastagePercent = Math.min(100, nonNegative(input.wastagePercent));
  const baseArea = nonNegative(input.length) * nonNegative(input.width) * rooms;
  const wastageArea = baseArea * wastagePercent / 100;
  const totalArea = baseArea + wastageArea;
  const parsedRate = nonNegative(input.pricePerSqft);

  return {
    rooms,
    wastagePercent,
    baseArea,
    wastageArea,
    totalArea,
    rate: parsedRate > 0 ? parsedRate : null,
    materialCost: parsedRate > 0 && totalArea > 0 ? totalArea * parsedRate : null,
  };
}
