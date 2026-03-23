import { Response, type Server } from "miragejs";

import { serializeSchoolClass } from "@/src/server/serializers";
import type { MockSchemaShape, SchoolClassModelShape } from "@/src/server/types";
import { parseSchoolClassInput } from "@/src/server/validators";

const CLASS_NOT_FOUND = { message: "Turma não encontrada." };
const SCHOOL_NOT_FOUND = { message: "Escola não encontrada." };
const INVALID_CLASS_PAYLOAD = {
  message:
    "Payload inválido. Informe nome, turno, ano letivo e schoolId válidos.",
};

function parseRequestBody(requestBody: string): unknown {
  if (!requestBody) {
    return null;
  }

  return JSON.parse(requestBody) as unknown;
}

function toSchoolClassModelShape(schoolClass: unknown): SchoolClassModelShape | null {
  if (!schoolClass) {
    return null;
  }

  return schoolClass as SchoolClassModelShape;
}

function toMockSchema(schema: unknown): MockSchemaShape {
  return schema as MockSchemaShape;
}

export function registerClassRoutes(server: Server) {
  server.get("/classes", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const schoolId = Array.isArray(request.queryParams.schoolId)
      ? request.queryParams.schoolId[0]
      : request.queryParams.schoolId;
    const classes = schoolId
      ? mockSchema.classes.where({ schoolId }).models
      : mockSchema.classes.all().models;

    return {
      classes: classes.map((schoolClass) =>
        serializeSchoolClass(schoolClass as SchoolClassModelShape)
      ),
    };
  });

  server.get("/classes/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const schoolClass = toSchoolClassModelShape(
      mockSchema.classes.find(request.params.id)
    );

    if (!schoolClass) {
      return new Response(404, {}, CLASS_NOT_FOUND);
    }

    return { class: serializeSchoolClass(schoolClass) };
  });

  server.post("/classes", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const payload = parseSchoolClassInput(parseRequestBody(request.requestBody), {
      requireSchoolId: true,
    });

    if (!payload) {
      return new Response(422, {}, INVALID_CLASS_PAYLOAD);
    }

    const school = mockSchema.schools.find(payload.schoolId);

    if (!school) {
      return new Response(404, {}, SCHOOL_NOT_FOUND);
    }

    const schoolClass = mockSchema.classes.create({
      name: payload.name,
      shift: payload.shift,
      schoolYear: payload.schoolYear,
      school,
    }) as SchoolClassModelShape;

    return new Response(201, {}, { class: serializeSchoolClass(schoolClass) });
  });

  server.put("/classes/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const schoolClass = toSchoolClassModelShape(
      mockSchema.classes.find(request.params.id)
    );

    if (!schoolClass) {
      return new Response(404, {}, CLASS_NOT_FOUND);
    }

    const payload = parseSchoolClassInput(parseRequestBody(request.requestBody), {
      requireSchoolId: false,
    });

    if (!payload) {
      return new Response(422, {}, INVALID_CLASS_PAYLOAD);
    }

    schoolClass.update({
      name: payload.name,
      shift: payload.shift,
      schoolYear: payload.schoolYear,
    });

    return { class: serializeSchoolClass(schoolClass) };
  });

  server.del("/classes/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const schoolClass = toSchoolClassModelShape(
      mockSchema.classes.find(request.params.id)
    );

    if (!schoolClass) {
      return new Response(404, {}, CLASS_NOT_FOUND);
    }

    schoolClass.destroy();

    return new Response(204);
  });
}
