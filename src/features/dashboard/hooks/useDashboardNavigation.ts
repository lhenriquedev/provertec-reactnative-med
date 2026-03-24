import { router } from "expo-router";

import type { School } from "@/src/features/schools/types/school.types";

export interface DashboardNavigation {
  onViewSchools: () => void;
  onViewTopSchool: (school: School | undefined) => void;
  onViewSchool: (school: School) => void;
  onViewAllSchools: () => void;
}

export function useDashboardNavigation(): DashboardNavigation {
  const onViewSchools = () => {
    router.push("/schools");
  };

  const onViewTopSchool = (school: School | undefined) => {
    if (school) {
      router.push(`/schools/${school.id}` as never);
    }
  };

  const onViewSchool = (school: School) => {
    router.push(`/schools/${school.id}` as never);
  };

  const onViewAllSchools = () => {
    router.push("/schools");
  };

  return {
    onViewSchools,
    onViewTopSchool,
    onViewSchool,
    onViewAllSchools,
  };
}
