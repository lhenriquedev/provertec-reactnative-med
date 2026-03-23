import {
  schoolClassDetailResponseDtoSchema,
  schoolClassInputSchema,
  schoolClassListResponseDtoSchema,
  schoolClassUpdateInputSchema,
} from "@/src/domain/classes/schemas";
import type {
  SchoolClassDetailResponseDto,
  SchoolClassFilters,
  SchoolClassInput,
  SchoolClassListResponseDto,
  SchoolClassUpdateInput,
} from "@/src/domain/classes/types";
import { apiClient } from "@/src/infra/http/api-client";
import { normalizeHttpError } from "@/src/infra/http/errors";

export const listClassesRequest = async (
  classFilters: SchoolClassFilters
): Promise<SchoolClassListResponseDto> => {
  try {
    const response = await apiClient.get("/classes", {
      params: {
        schoolId: classFilters.schoolId,
      },
    });

    return schoolClassListResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const getClassRequest = async (
  classId: string
): Promise<SchoolClassDetailResponseDto> => {
  try {
    const response = await apiClient.get(`/classes/${classId}`);
    return schoolClassDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const createClassRequest = async (
  classInput: SchoolClassInput
): Promise<SchoolClassDetailResponseDto> => {
  const payload = schoolClassInputSchema.parse(classInput);

  try {
    const response = await apiClient.post("/classes", payload);
    return schoolClassDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const updateClassRequest = async (
  classId: string,
  classInput: SchoolClassUpdateInput
): Promise<SchoolClassDetailResponseDto> => {
  const payload = schoolClassUpdateInputSchema.parse(classInput);

  try {
    const response = await apiClient.put(`/classes/${classId}`, payload);
    return schoolClassDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const deleteClassRequest = async (classId: string): Promise<void> => {
  try {
    await apiClient.delete(`/classes/${classId}`);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};
