import type { SchoolClassModelShape, SchoolModelShape, SerializedSchool, SerializedSchoolClass } from "@/src/server/types";

export function serializeSchool(school: SchoolModelShape): SerializedSchool {
  return {
    id: school.id,
    name: school.name,
    address: school.address,
    classesCount: school.classes.length,
  };
}

export function serializeSchoolClass(
  schoolClass: SchoolClassModelShape
): SerializedSchoolClass {
  return {
    id: schoolClass.id,
    name: schoolClass.name,
    shift: schoolClass.shift,
    schoolYear: schoolClass.schoolYear,
    schoolId: schoolClass.schoolId,
  };
}
