export type School = {
  id: string;
  name: string;
  address: string;
  classesCount: number;
};

export type SchoolInput = {
  name: string;
  address: string;
};

export type SchoolDto = {
  id: string;
  name: string;
  address: string;
  classesCount: number;
};

export type SchoolListResponseDto = {
  schools: SchoolDto[];
};

export type SchoolDetailResponseDto = {
  school: SchoolDto;
};
