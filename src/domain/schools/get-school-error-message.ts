const FALLBACK_MESSAGE = "Não foi possível concluir a operação.";

export const getSchoolErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return FALLBACK_MESSAGE;
};
