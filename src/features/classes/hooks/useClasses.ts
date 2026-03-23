import {
  useCreateClassMutation,
  useDeleteClassMutation,
  useUpdateClassMutation,
} from "@/src/features/classes/queries/mutations";
import {
  useClassQuery,
  useClassesQuery,
} from "@/src/features/classes/queries/queries";
import type { SchoolClassFilters } from "@/src/features/classes/types/class.types";

export const useClasses = (classFilters: SchoolClassFilters = {}) => {
  return {
    classesQuery: useClassesQuery(classFilters),
    createClassMutation: useCreateClassMutation(),
    updateClassMutation: useUpdateClassMutation(),
    deleteClassMutation: useDeleteClassMutation(),
  };
};

export const useClassDetails = (classId: string) => {
  return useClassQuery(classId);
};
