import type { SchoolInput } from "@/src/domain/schools/types";

type SchoolFormSource = Partial<Pick<SchoolInput, "name" | "address">>;

export const getSchoolFormDefaultValues = (
  school?: SchoolFormSource | null
): SchoolInput => {
  if (!school) {
    return {
      name: "",
      address: "",
    };
  }

  return {
    name: school.name ?? "",
    address: school.address ?? "",
  };
};
