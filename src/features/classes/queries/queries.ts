import { useQuery } from "@tanstack/react-query";

import { classQueryKeys } from "@/src/features/classes/queries/query-keys";
import { classRepository } from "@/src/features/classes/repository/ClassRepository";
import type { SchoolClassFilters } from "@/src/features/classes/types/class.types";

export const useClassesQuery = (classFilters: SchoolClassFilters = {}) => {
  return useQuery({
    queryKey: classQueryKeys.list(classFilters),
    queryFn: () => classRepository.list(classFilters),
  });
};

export const useClassQuery = (classId: string) => {
  return useQuery({
    queryKey: classQueryKeys.detail(classId),
    queryFn: () => classRepository.getById(classId),
    enabled: classId.trim().length > 0,
  });
};
