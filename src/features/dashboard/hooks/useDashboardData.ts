import { useMemo } from "react";

import { useSchoolsQuery } from "@/src/features/schools/queries/queries";
import { useClassesQuery } from "@/src/features/classes/queries/queries";
import type { School } from "@/src/features/schools/types/school.types";
import type { SchoolClass } from "@/src/features/classes/types/class.types";

import { getShiftSummary } from "../utils/getShiftSummary";
import type {
  ShiftSummaryItem,
  DashboardMetrics,
  HighlightedSchool,
} from "../types/dashboard.types";

export interface DashboardData {
  schools: School[];
  classes: SchoolClass[];
  metrics: DashboardMetrics;
  topSchool: School | undefined;
  shiftSummary: ShiftSummaryItem[];
  leadingShift: ShiftSummaryItem | undefined;
  highlightedSchools: HighlightedSchool[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

export function useDashboardData(): DashboardData {
  const schoolsQuery = useSchoolsQuery();
  const classesQuery = useClassesQuery();

  const schools = useMemo(() => schoolsQuery.data ?? [], [schoolsQuery.data]);
  const classes = useMemo(() => classesQuery.data ?? [], [classesQuery.data]);

  const totalSchools = schools.length;
  const totalClasses = classes.length;

  const shiftSummary = useMemo(
    () => getShiftSummary(classes.map((c) => c.shift)),
    [classes]
  );

  const topSchool = useMemo(() => {
    if (schools.length === 0) return undefined;
    return [...schools].sort((a, b) => b.classesCount - a.classesCount)[0];
  }, [schools]);

  const leadingShift = useMemo(() => shiftSummary[0], [shiftSummary]);

  const highlightedSchools = useMemo(() => {
    return [...schools]
      .sort((a, b) => b.classesCount - a.classesCount)
      .slice(0, 3)
      .map((school, index) => ({
        ...school,
        rank: index + 1,
      }));
  }, [schools]);

  const metrics: DashboardMetrics = useMemo(
    () => ({
      totalSchools,
      totalClasses,
      averageClassesPerSchool: totalSchools > 0 ? totalClasses / totalSchools : 0,
      shiftCount: shiftSummary.length,
    }),
    [totalSchools, totalClasses, shiftSummary.length]
  );

  return {
    schools,
    classes,
    metrics,
    topSchool,
    shiftSummary,
    leadingShift,
    highlightedSchools,
    isLoading: schoolsQuery.isLoading || classesQuery.isLoading,
    isError: schoolsQuery.isError || classesQuery.isError,
    error: (schoolsQuery.error || classesQuery.error || null) as Error | null,
  };
}
