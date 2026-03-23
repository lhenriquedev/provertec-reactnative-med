import { z } from "zod";

const nonEmptyTrimmedStringSchema = z.string().trim().min(1);

export const schoolClassInputSchema = z.object({
  name: nonEmptyTrimmedStringSchema,
  shift: nonEmptyTrimmedStringSchema,
  schoolYear: nonEmptyTrimmedStringSchema,
  schoolId: nonEmptyTrimmedStringSchema,
});

export const schoolClassUpdateInputSchema = z.object({
  name: nonEmptyTrimmedStringSchema,
  shift: nonEmptyTrimmedStringSchema,
  schoolYear: nonEmptyTrimmedStringSchema,
});

export const schoolClassDtoSchema = z.object({
  id: nonEmptyTrimmedStringSchema,
  name: nonEmptyTrimmedStringSchema,
  shift: nonEmptyTrimmedStringSchema,
  schoolYear: nonEmptyTrimmedStringSchema,
  schoolId: nonEmptyTrimmedStringSchema,
});

export const schoolClassListResponseDtoSchema = z.object({
  classes: z.array(schoolClassDtoSchema),
});

export const schoolClassDetailResponseDtoSchema = z.object({
  class: schoolClassDtoSchema,
});
