export type SchoolClass = {
  id: string;
  name: string;
  shift: string;
  schoolYear: string;
  schoolId: string;
};

export type SchoolClassInput = {
  name: string;
  shift: string;
  schoolYear: string;
  schoolId: string;
};

export type SchoolClassUpdateInput = {
  name: string;
  shift: string;
  schoolYear: string;
};

export type SchoolClassFilters = {
  schoolId?: string;
};

export type SchoolClassDto = {
  id: string;
  name: string;
  shift: string;
  schoolYear: string;
  schoolId: string;
};

export type SchoolClassListResponseDto = {
  classes: SchoolClassDto[];
};

export type SchoolClassDetailResponseDto = {
  class: SchoolClassDto;
};
