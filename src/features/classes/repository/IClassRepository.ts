import type { SchoolClass } from "@/src/domain/classes/types";

export interface IClassRepository {
  list(filters: { schoolId?: string }): Promise<SchoolClass[]>;
  getById(classId: string): Promise<SchoolClass>;
  create(classInput: SchoolClass): Promise<SchoolClass>;
  update(classId: string, classInput: SchoolClass): Promise<SchoolClass>;
  delete(classId: string): Promise<void>;
}
