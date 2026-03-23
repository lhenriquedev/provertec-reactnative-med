import { Response, type Server } from "miragejs";

import { serializeSchool } from "@/src/server/serializers";
import type { MockSchemaShape, SchoolModelShape } from "@/src/server/types";
import { parseSchoolInput } from "@/src/server/validators";

const SCHOOL_NOT_FOUND = { message: "Escola não encontrada." };
const INVALID_SCHOOL_PAYLOAD = {
  message: "Payload inválido. Informe nome e endereço obrigatórios.",
};

function parseRequestBody(requestBody: string): unknown {
  if (!requestBody) {
    return null;
  }

  return JSON.parse(requestBody) as unknown;
}

function toSchoolModelShape(school: unknown): SchoolModelShape | null {
  if (!school) {
    return null;
  }

  return school as SchoolModelShape;
}

function toMockSchema(schema: unknown): MockSchemaShape {
  return schema as MockSchemaShape;
}

export function registerSchoolRoutes(server: Server) {
  server.get("/schools", (schema) => {
    const mockSchema = toMockSchema(schema);
    const schools = mockSchema.schools
      .all()
      .models.map((school) => serializeSchool(school as SchoolModelShape));

    return { schools };
  });

  server.get("/schools/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const school = toSchoolModelShape(mockSchema.schools.find(request.params.id));

    if (!school) {
      return new Response(404, {}, SCHOOL_NOT_FOUND);
    }

    return { school: serializeSchool(school) };
  });

  server.post("/schools", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const payload = parseSchoolInput(parseRequestBody(request.requestBody));

    if (!payload) {
      return new Response(422, {}, INVALID_SCHOOL_PAYLOAD);
    }

    const school = mockSchema.schools.create(payload);

    return new Response(201, {}, { school: serializeSchool(school) });
  });

  server.put("/schools/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const school = toSchoolModelShape(mockSchema.schools.find(request.params.id));

    if (!school) {
      return new Response(404, {}, SCHOOL_NOT_FOUND);
    }

    const payload = parseSchoolInput(parseRequestBody(request.requestBody));

    if (!payload) {
      return new Response(422, {}, INVALID_SCHOOL_PAYLOAD);
    }

    school.update(payload);

    return { school: serializeSchool(school) };
  });

  server.del("/schools/:id", (schema, request) => {
    const mockSchema = toMockSchema(schema);
    const school = toSchoolModelShape(mockSchema.schools.find(request.params.id));

    if (!school) {
      return new Response(404, {}, SCHOOL_NOT_FOUND);
    }

    school.classes.models.forEach((schoolClass) => schoolClass.destroy());
    school.destroy();

    return new Response(204);
  });
}
