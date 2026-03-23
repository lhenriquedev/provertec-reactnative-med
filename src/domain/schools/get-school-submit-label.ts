type SchoolFormMode = "create" | "edit";

export const getSchoolSubmitLabel = (
  mode: SchoolFormMode,
  isSubmitting: boolean
): string => {
  if (isSubmitting) {
    return mode === "create" ? "Criando escola..." : "Salvando alterações...";
  }

  return mode === "create" ? "Criar escola" : "Salvar alterações";
};
