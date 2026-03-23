import { isAppError } from "@/src/infra/http/errors";

export function getClassErrorMessage(error: unknown): string {
  if (isAppError(error)) {
    return error.message;
  }

  return "Ocorreu um erro inesperado. Tente novamente.";
}
