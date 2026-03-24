export interface ShiftSummaryItem {
  shift: string;
  total: number;
}

export function getShiftSummary(shifts: string[]): ShiftSummaryItem[] {
  const counts = shifts.reduce<Record<string, number>>((acc, shift) => {
    acc[shift] = (acc[shift] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([shift, total]) => ({ shift, total }))
    .sort((left, right) => right.total - left.total);
}
