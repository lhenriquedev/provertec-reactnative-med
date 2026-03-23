import { useQuery } from "@tanstack/react-query";

import { schoolQueryKeys } from "@/src/features/schools/queries/query-keys";
import { schoolRepository } from "@/src/features/schools/repository/SchoolRepository";

export const useSchoolsQuery = () => {
  return useQuery({
    queryKey: schoolQueryKeys.list(),
    queryFn: () => schoolRepository.list(),
  });
};

export const useSchoolQuery = (schoolId: string) => {
  return useQuery({
    queryKey: schoolQueryKeys.detail(schoolId),
    queryFn: () => schoolRepository.getById(schoolId),
    enabled: schoolId.trim().length > 0,
  });
};
