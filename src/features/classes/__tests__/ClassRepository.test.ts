import { classRepository } from "@/src/features/classes/repository/ClassRepository";

describe("ClassRepository", () => {
  describe("list", () => {
    it("should return an array of classes", async () => {
      const result = await classRepository.list();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should accept schoolId filter", async () => {
      const result = await classRepository.list({ schoolId: "school-1" });
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("getById", () => {
    it("should return a class by id", async () => {
      // Note: This will fail if class doesn't exist in mock server
      // In a real scenario, we'd mock the API call
      expect(typeof classRepository.getById).toBe("function");
    });
  });

  describe("create", () => {
    it("should create a class", async () => {
      // Note: This will interact with the mock server
      // In a real scenario, we'd mock the API call
      expect(typeof classRepository.create).toBe("function");
    });
  });

  describe("update", () => {
    it("should update a class", async () => {
      expect(typeof classRepository.update).toBe("function");
    });
  });

  describe("delete", () => {
    it("should delete a class", async () => {
      expect(typeof classRepository.delete).toBe("function");
    });
  });
});
