import { useMutation, useQueryClient } from "@tanstack/react-query";

import { schoolQueryKeys } from "@/src/features/schools/queries/query-keys";
import { schoolRepository } from "@/src/features/schools/repository/SchoolRepository";
import type { SchoolInput } from "@/src/features/schools/types/school.types";

type UpdateSchoolVariables = {
  schoolId: string;
  schoolInput: SchoolInput;
};

export const useCreateSchoolMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (schoolInput: SchoolInput) => schoolRepository.create(schoolInput),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
    },
  });
};

export const useUpdateSchoolMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ schoolId, schoolInput }: UpdateSchoolVariables) => {
      return schoolRepository.update(schoolId, schoolInput);
    },
    onSuccess: (_updatedSchool, variables) => {
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
      void queryClient.invalidateQueries({
        queryKey: schoolQueryKeys.detail(variables.schoolId),
      });
    },
  });
};

export const useDeleteSchoolMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (schoolId: string) => schoolRepository.delete(schoolId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
    },
  });
};
