import {
  mapSchoolClassDtoToSchoolClass,
  mapSchoolClassInputToPayload,
  mapSchoolClassUpdateInputToPayload,
} from "@/src/features/classes/adapters/ClassAdapter";
import type { IClassRepository } from "@/src/features/classes/repository/IClassRepository";
import type {
  SchoolClass,
  SchoolClassFilters,
  SchoolClassInput,
  SchoolClassUpdateInput,
} from "@/src/features/classes/types/class.types";

import {
  createClassRequest,
  deleteClassRequest,
  getClassRequest,
  listClassesRequest,
  updateClassRequest,
} from "@/src/domain/classes/service";

export class ClassRepository implements IClassRepository {
  async list(classFilters: SchoolClassFilters = {}): Promise<SchoolClass[]> {
    const response = await listClassesRequest(classFilters);
    return response.classes.map(mapSchoolClassDtoToSchoolClass);
  }

  async getById(classId: string): Promise<SchoolClass> {
    const response = await getClassRequest(classId);
    return mapSchoolClassDtoToSchoolClass(response.class);
  }

  async create(classInput: SchoolClassInput): Promise<SchoolClass> {
    const response = await createClassRequest(
      mapSchoolClassInputToPayload(classInput)
    );

    return mapSchoolClassDtoToSchoolClass(response.class);
  }

  async update(
    classId: string,
    classInput: SchoolClassUpdateInput
  ): Promise<SchoolClass> {
    const response = await updateClassRequest(
      classId,
      mapSchoolClassUpdateInputToPayload(classInput)
    );

    return mapSchoolClassDtoToSchoolClass(response.class);
  }

  async delete(classId: string): Promise<void> {
    await deleteClassRequest(classId);
  }
}

export const classRepository = new ClassRepository();
