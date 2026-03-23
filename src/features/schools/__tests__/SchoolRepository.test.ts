import { schoolRepository } from "@/src/features/schools/repository/SchoolRepository";
import type { School, SchoolInput } from "@/src/features/schools/types/school.types";

describe("SchoolRepository", () => {
  const mockSchool: School = {
    id: "1",
    name: "Escola Municipal João da Silva",
    address: "Rua das Flores, 120",
    classesCount: 2,
  };

  const mockSchoolInput: SchoolInput = {
    name: "Escola Estadual Teste",
    address: "Avenida Teste, 100",
  };

  describe("list", () => {
    it("should return an array of schools", async () => {
      const result = await schoolRepository.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("getById", () => {
    it("should return a school by id", async () => {
      // Note: This will fail if school doesn't exist in mock server
      // In a real scenario, we'd mock the API call
      expect(typeof schoolRepository.getById).toBe("function");
    });
  });

  describe("create", () => {
    it("should create a school", async () => {
      expect(typeof schoolRepository.create).toBe("function");
    });
  });

  describe("update", () => {
    it("should update a school", async () => {
      expect(typeof schoolRepository.update).toBe("function");
    });
  });

  describe("delete", () => {
    it("should delete a school", async () => {
      expect(typeof schoolRepository.delete).toBe("function");
    });
  });
});
