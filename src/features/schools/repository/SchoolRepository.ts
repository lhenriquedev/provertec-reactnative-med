import {
  mapSchoolDtoToSchool,
  mapSchoolInputToPayload,
} from "@/src/features/schools/adapters/SchoolAdapter";
import type { ISchoolRepository } from "@/src/features/schools/repository/ISchoolRepository";
import type { School, SchoolInput } from "@/src/features/schools/types/school.types";

import {
  createSchoolRequest,
  deleteSchoolRequest,
  getSchoolRequest,
  listSchoolsRequest,
  updateSchoolRequest,
} from "@/src/domain/schools/service";

export class SchoolRepository implements ISchoolRepository {
  async list(): Promise<School[]> {
    const response = await listSchoolsRequest();
    return response.schools.map(mapSchoolDtoToSchool);
  }

  async getById(schoolId: string): Promise<School> {
    const response = await getSchoolRequest(schoolId);
    return mapSchoolDtoToSchool(response.school);
  }

  async create(schoolInput: SchoolInput): Promise<School> {
    const response = await createSchoolRequest(mapSchoolInputToPayload(schoolInput));
    return mapSchoolDtoToSchool(response.school);
  }

  async update(schoolId: string, schoolInput: SchoolInput): Promise<School> {
    const response = await updateSchoolRequest(
      schoolId,
      mapSchoolInputToPayload(schoolInput)
    );

    return mapSchoolDtoToSchool(response.school);
  }

  async delete(schoolId: string): Promise<void> {
    await deleteSchoolRequest(schoolId);
  }
}

export const schoolRepository = new SchoolRepository();
