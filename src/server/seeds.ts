import type { Server } from "miragejs";

export function seedServer(server: Server) {
  server.db.loadData({
    schools: [
      {
        id: "1",
        name: "Escola Municipal João da Silva",
        address: "Rua das Flores, 120",
      },
      {
        id: "2",
        name: "Escola Estadual Maria Santos",
        address: "Avenida Brasil, 890",
      },
      {
        id: "3",
        name: "Escola Municipal Pedro Oliveira",
        address: "Rua do Comércio, 45",
      },
    ],
    classes: [
      {
        id: "1",
        name: "1º Ano A",
        shift: "Manhã",
        schoolYear: "2025",
        schoolId: "1",
      },
      {
        id: "2",
        name: "2º Ano B",
        shift: "Tarde",
        schoolYear: "2025",
        schoolId: "1",
      },
      {
        id: "3",
        name: "3º Ano A",
        shift: "Manhã",
        schoolYear: "2025",
        schoolId: "2",
      },
      {
        id: "4",
        name: "4º Ano B",
        shift: "Tarde",
        schoolYear: "2025",
        schoolId: "2",
      },
      {
        id: "5",
        name: "5º Ano A",
        shift: "Manhã",
        schoolYear: "2025",
        schoolId: "3",
      },
    ],
  });
}
