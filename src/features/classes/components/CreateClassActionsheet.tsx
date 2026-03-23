import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
  ActionsheetScrollView,
} from "@/src/components/ui/actionsheet";
import { Button, ButtonSpinner, ButtonText } from "@/src/components/ui/button";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { ClassForm } from "@/src/features/classes/components/ClassForm";
import { ClassSubmitError } from "@/src/features/classes/components/ClassSubmitError";
import {
  mapFormValuesToClassInput,
  useClassForm,
} from "@/src/features/classes/hooks/useClassForm";
import type { SchoolClassInput } from "@/src/features/classes/types/class.types";
import { RetailBadge } from "@/src/shared/components/RetailBadge";

type CreateClassActionsheetProps = {
  schoolId: string;
  isOpen: boolean;
  isSubmitting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSubmit: (values: SchoolClassInput) => Promise<void> | void;
};

export function CreateClassActionsheet({
  schoolId,
  isOpen,
  isSubmitting,
  errorMessage,
  onClose,
  onSubmit,
}: CreateClassActionsheetProps) {
  const { control, handleSubmit, formState } = useClassForm({ isOpen });

  const handleFormSubmit = handleSubmit(async (values) => {
    await onSubmit(mapFormValuesToClassInput(values, schoolId));
  });

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop className="bg-background-950/70" />
      <ActionsheetContent className="max-h-[92%] rounded-t-[36px] border-outline-200 bg-background-50 px-0 pb-safe">
        <ActionsheetDragIndicatorWrapper className="pt-2">
          <ActionsheetDragIndicator className="w-16 bg-tertiary-300" />
        </ActionsheetDragIndicatorWrapper>

        <ActionsheetScrollView
          className="w-full"
          contentContainerClassName="px-5 pb-6 pt-3"
          showsVerticalScrollIndicator={false}
        >
          <VStack className="gap-6">
            <VStack className="gap-4">
              <VStack className="gap-2">
                <RetailBadge
                  label="Nova turma"
                  tone="accent"
                  className="self-start border-tertiary-200 bg-tertiary-100"
                />
                <Text bold className="text-typography-950" size="2xl">
                  Nova Turma
                </Text>
                <Text className="leading-6 text-typography-600" size="sm">
                  Cadastre uma turma com nome, turno e ano letivo para vinculá-la à escola.
                </Text>
              </VStack>
            </VStack>

            <ClassForm
              control={control}
              errors={formState.errors}
              isDisabled={isSubmitting}
            />

            <ClassSubmitError message={errorMessage} />

            <VStack className="gap-3 pt-2">
              <Button
                className="h-12 rounded-xl bg-primary-500 shadow-lg shadow-primary-200"
                onPress={handleFormSubmit}
                isDisabled={isSubmitting}
              >
                {isSubmitting ? <ButtonSpinner /> : null}
                <ButtonText>
                  {isSubmitting ? "Salvando..." : "Salvar Turma"}
                </ButtonText>
              </Button>
              <Button
                className="h-12 rounded-xl border-0 bg-tertiary-100"
                action="secondary"
                onPress={onClose}
                isDisabled={isSubmitting}
              >
                <ButtonText className="text-tertiary-800">Cancelar</ButtonText>
              </Button>
            </VStack>
          </VStack>
        </ActionsheetScrollView>
      </ActionsheetContent>
    </Actionsheet>
  );
}
