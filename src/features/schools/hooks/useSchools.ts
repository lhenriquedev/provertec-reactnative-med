import {
  useCreateSchoolMutation,
  useDeleteSchoolMutation,
  useUpdateSchoolMutation,
} from "@/src/features/schools/queries/mutations";
import { useSchoolQuery, useSchoolsQuery } from "@/src/features/schools/queries/queries";

export const useSchools = () => {
  return {
    schoolsQuery: useSchoolsQuery(),
    createSchoolMutation: useCreateSchoolMutation(),
    updateSchoolMutation: useUpdateSchoolMutation(),
    deleteSchoolMutation: useDeleteSchoolMutation(),
  };
};

export const useSchoolDetails = (schoolId: string) => {
  return useSchoolQuery(schoolId);
};
