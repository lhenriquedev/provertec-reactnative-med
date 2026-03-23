import { useMutation, useQueryClient } from "@tanstack/react-query";

import { classQueryKeys } from "@/src/features/classes/queries/query-keys";
import { classRepository } from "@/src/features/classes/repository/ClassRepository";
import { schoolQueryKeys } from "@/src/features/schools/queries/query-keys";
import type {
  SchoolClassInput,
  SchoolClassUpdateInput,
} from "@/src/features/classes/types/class.types";

type UpdateClassVariables = {
  classId: string;
  classInput: SchoolClassUpdateInput;
};

export const useCreateClassMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classInput: SchoolClassInput) =>
      classRepository.create(classInput),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: classQueryKeys.all });
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
    },
  });
};

export const useUpdateClassMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ classId, classInput }: UpdateClassVariables) => {
      return classRepository.update(classId, classInput);
    },
    onSuccess: (_updatedClass, variables) => {
      void queryClient.invalidateQueries({ queryKey: classQueryKeys.all });
      void queryClient.invalidateQueries({
        queryKey: classQueryKeys.detail(variables.classId),
      });
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
    },
  });
};

export const useDeleteClassMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => classRepository.delete(classId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: classQueryKeys.all });
      void queryClient.invalidateQueries({ queryKey: schoolQueryKeys.all });
    },
  });
};
