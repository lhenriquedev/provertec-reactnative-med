import type { School, SchoolDto, SchoolInput } from "@/src/domain/schools/types";

export const mapSchoolDtoToSchool = (schoolDto: SchoolDto): School => {
  return {
    id: schoolDto.id,
    name: schoolDto.name,
    address: schoolDto.address,
    classesCount: schoolDto.classesCount,
  };
};

export const mapSchoolInputToPayload = (schoolInput: SchoolInput): SchoolInput => {
  return {
    name: schoolInput.name.trim(),
    address: schoolInput.address.trim(),
  };
};
