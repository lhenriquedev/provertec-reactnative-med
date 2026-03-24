import { getShiftSummary } from "../utils/getShiftSummary";

describe("getShiftSummary", () => {
  it("returns empty array for empty input", () => {
    expect(getShiftSummary([])).toEqual([]);
  });

  it("aggregates shifts correctly", () => {
    const shifts = ["Manhã", "Tarde", "Manhã", "Noite", "Manhã"];
    const result = getShiftSummary(shifts);

    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ shift: "Manhã", total: 3 });
    expect(result[1]).toEqual({ shift: "Tarde", total: 1 });
    expect(result[2]).toEqual({ shift: "Noite", total: 1 });
  });

  it("sorts by total in descending order", () => {
    const shifts = ["A", "B", "B", "C", "C", "C"];
    const result = getShiftSummary(shifts);

    expect(result[0].shift).toBe("C");
    expect(result[0].total).toBe(3);
    expect(result[1].shift).toBe("B");
    expect(result[1].total).toBe(2);
    expect(result[2].shift).toBe("A");
    expect(result[2].total).toBe(1);
  });
});
