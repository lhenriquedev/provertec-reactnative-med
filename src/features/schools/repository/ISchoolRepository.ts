import type { School } from "@/src/domain/schools/types";

export interface ISchoolRepository {
  list(): Promise<School[]>;
  getById(schoolId: string): Promise<School>;
  create(schoolInput: School): Promise<School>;
  update(schoolId: string, schoolInput: School): Promise<School>;
  delete(schoolId: string): Promise<void>;
}
