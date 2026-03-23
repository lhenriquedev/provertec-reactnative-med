import { z } from "zod";

const nonEmptyTrimmedStringSchema = z.string().trim().min(1);

export const schoolInputSchema = z.object({
  name: nonEmptyTrimmedStringSchema,
  address: nonEmptyTrimmedStringSchema,
});

export const schoolDtoSchema = z.object({
  id: nonEmptyTrimmedStringSchema,
  name: nonEmptyTrimmedStringSchema,
  address: nonEmptyTrimmedStringSchema,
  classesCount: z.number().int().gte(0),
});

export const schoolListResponseDtoSchema = z.object({
  schools: z.array(schoolDtoSchema),
});

export const schoolDetailResponseDtoSchema = z.object({
  school: schoolDtoSchema,
});
