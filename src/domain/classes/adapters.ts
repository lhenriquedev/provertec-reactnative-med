import type { SchoolClass, SchoolClassDto, SchoolClassInput, SchoolClassUpdateInput } from "@/src/domain/classes/types";

export const mapSchoolClassDtoToSchoolClass = (classDto: SchoolClassDto): SchoolClass => {
  return {
    id: classDto.id,
    name: classDto.name,
    shift: classDto.shift,
    schoolYear: classDto.schoolYear,
    schoolId: classDto.schoolId,
  };
};

export const mapSchoolClassInputToPayload = (
  classInput: SchoolClassInput
): SchoolClassInput => {
  return {
    name: classInput.name.trim(),
    shift: classInput.shift.trim(),
    schoolYear: classInput.schoolYear.trim(),
    schoolId: classInput.schoolId.trim(),
  };
};

export const mapSchoolClassUpdateInputToPayload = (
  classInput: SchoolClassUpdateInput
): SchoolClassUpdateInput => {
  return {
    name: classInput.name.trim(),
    shift: classInput.shift.trim(),
    schoolYear: classInput.schoolYear.trim(),
  };
};
