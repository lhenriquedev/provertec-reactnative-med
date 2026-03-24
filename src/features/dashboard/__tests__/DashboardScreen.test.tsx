import { render, screen } from "@testing-library/react-native";
import { DashboardScreen } from "@/src/features/dashboard/screens/DashboardScreen";

jest.mock("@/src/features/schools/queries/queries", () => ({
  useSchoolsQuery: () => ({
    isLoading: false,
    isError: false,
    data: [
      { id: "1", name: "Escola A", address: "Centro", classesCount: 5 },
    ],
  }),
}));

jest.mock("@/src/features/classes/queries/queries", () => ({
  useClassesQuery: () => ({
    isLoading: false,
    isError: false,
    data: [{ id: "c1", shift: "Manha" }],
  }),
}));

jest.mock("expo-router", () => ({
  router: {
    push: jest.fn(),
  },
}));

describe("DashboardScreen", () => {
  it("renders the hero section with primary CTA", () => {
    render(<DashboardScreen />);
    expect(screen.getByText("Painel de Gestão")).toBeTruthy();
    expect(screen.getByText("Ver escolas")).toBeTruthy();
  });

  it("renders priority cards", () => {
    render(<DashboardScreen />);
    expect(screen.getByText("Prioridades do dia")).toBeTruthy();
    expect(screen.getByText("Escola com mais turmas")).toBeTruthy();
    expect(screen.getByText("Turno com mais turmas")).toBeTruthy();
  });

  it("renders network metrics", () => {
    render(<DashboardScreen />);
    expect(screen.getByText("Métricas da rede")).toBeTruthy();
    expect(screen.getByText("Escolas ativas")).toBeTruthy();
  });

  it("renders highlighted schools section", () => {
    render(<DashboardScreen />);
    expect(screen.getByText("Escolas em destaque")).toBeTruthy();
  });

  it("renders shift distribution section", () => {
    render(<DashboardScreen />);
    expect(screen.getByText("Distribuição por turno")).toBeTruthy();
  });
});
