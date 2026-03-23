export function getClassSubmitLabel(mode: "create" | "edit"): string {
  return mode === "create" ? "Cadastrar" : "Salvar alterações";
}
