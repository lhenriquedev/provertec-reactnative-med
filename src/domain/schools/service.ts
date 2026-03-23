import { schoolDetailResponseDtoSchema, schoolInputSchema, schoolListResponseDtoSchema } from "@/src/domain/schools/schemas";
import type { SchoolDetailResponseDto, SchoolInput, SchoolListResponseDto } from "@/src/domain/schools/types";
import { apiClient } from "@/src/infra/http/api-client";
import { normalizeHttpError } from "@/src/infra/http/errors";

export const listSchoolsRequest = async (): Promise<SchoolListResponseDto> => {
  try {
    const response = await apiClient.get("/schools");
    return schoolListResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const getSchoolRequest = async (schoolId: string): Promise<SchoolDetailResponseDto> => {
  try {
    const response = await apiClient.get(`/schools/${schoolId}`);
    return schoolDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const createSchoolRequest = async (schoolInput: SchoolInput): Promise<SchoolDetailResponseDto> => {
  const payload = schoolInputSchema.parse(schoolInput);

  try {
    const response = await apiClient.post("/schools", payload);
    return schoolDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const updateSchoolRequest = async (
  schoolId: string,
  schoolInput: SchoolInput
): Promise<SchoolDetailResponseDto> => {
  const payload = schoolInputSchema.parse(schoolInput);

  try {
    const response = await apiClient.put(`/schools/${schoolId}`, payload);
    return schoolDetailResponseDtoSchema.parse(response.data);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};

export const deleteSchoolRequest = async (schoolId: string): Promise<void> => {
  try {
    await apiClient.delete(`/schools/${schoolId}`);
  } catch (error: unknown) {
    throw normalizeHttpError(error);
  }
};
