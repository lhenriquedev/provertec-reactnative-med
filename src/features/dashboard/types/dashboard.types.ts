export interface ShiftSummaryItem {
  shift: string;
  total: number;
}

export interface DashboardMetrics {
  totalSchools: number;
  totalClasses: number;
  averageClassesPerSchool: number;
  shiftCount: number;
}

export interface HighlightedSchool {
  id: string;
  name: string;
  address: string;
  classesCount: number;
  rank: number;
}
