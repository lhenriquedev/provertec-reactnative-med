import type { SchoolClassFilters } from "@/src/domain/classes/types";

const makeListFilterKey = (classFilters: SchoolClassFilters) => {
  return {
    schoolId: classFilters.schoolId ?? "all",
  };
};

export const classQueryKeys = {
  all: ["classes"] as const,
  lists: () => [...classQueryKeys.all, "list"] as const,
  list: (classFilters: SchoolClassFilters) =>
    [...classQueryKeys.lists(), makeListFilterKey(classFilters)] as const,
  details: () => [...classQueryKeys.all, "detail"] as const,
  detail: (classId: string) => [...classQueryKeys.details(), classId] as const,
};
