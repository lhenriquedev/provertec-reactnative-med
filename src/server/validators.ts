import type { SchoolClassInput, SchoolInput } from "@/src/server/types";
import { z } from "zod";

type SchoolClassParserOptions = {
  requireSchoolId: boolean;
};

const nonEmptyTrimmedStringSchema = z.string().trim().min(1);

const schoolInputSchema = z.object({
  name: nonEmptyTrimmedStringSchema,
  address: nonEmptyTrimmedStringSchema,
});

const baseSchoolClassInputSchema = z.object({
  name: nonEmptyTrimmedStringSchema,
  shift: nonEmptyTrimmedStringSchema,
  schoolYear: nonEmptyTrimmedStringSchema,
});

const schoolClassWithSchoolIdSchema = baseSchoolClassInputSchema.extend({
  schoolId: nonEmptyTrimmedStringSchema,
});

const schoolClassWithoutRequiredSchoolIdSchema = baseSchoolClassInputSchema.extend({
  schoolId: z
    .unknown()
    .optional()
    .transform((value) => {
      if (typeof value !== "string") {
        return "";
      }

      const trimmedValue = value.trim();
      return trimmedValue.length > 0 ? trimmedValue : "";
    }),
});

export function parseSchoolInput(raw: unknown): SchoolInput | null {
  const result = schoolInputSchema.safeParse(raw);
  return result.success ? result.data : null;
}

export function parseSchoolClassInput(
  raw: unknown,
  options: SchoolClassParserOptions
): SchoolClassInput | null {
  const schema = options.requireSchoolId
    ? schoolClassWithSchoolIdSchema
    : schoolClassWithoutRequiredSchoolIdSchema;
  const result = schema.safeParse(raw);

  return result.success ? result.data : null;
}
