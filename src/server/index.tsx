import {
  Model,
  belongsTo,
  createServer,
  hasMany,
  type Server,
} from "miragejs";

import { registerClassRoutes } from "@/src/server/routes/classes";
import { registerSchoolRoutes } from "@/src/server/routes/schools";
import { seedServer } from "@/src/server/seeds";

let serverInstance: Server | undefined;

export function makeServer({ environment = "development" } = {}) {
  return createServer({
    environment,
    timing: 300,

    models: {
      school: Model.extend({
        classes: hasMany(),
      }),
      class: Model.extend({
        school: belongsTo(),
      }),
    },

    seeds(server) {
      seedServer(server);
    },

    routes() {
      this.namespace = "api";

      registerSchoolRoutes(this);
      registerClassRoutes(this);

      this.get("/health", () => ({ status: "ok" }));
      this.passthrough((request) => !request.url.includes("/api/"));
    },
  });
}

export function initializeMockServer() {
  if (serverInstance) {
    return serverInstance;
  }

  serverInstance = makeServer();
  return serverInstance;
}

export function shutdownMockServer() {
  if (!serverInstance) {
    return;
  }

  serverInstance.shutdown();
  serverInstance = undefined;
}
