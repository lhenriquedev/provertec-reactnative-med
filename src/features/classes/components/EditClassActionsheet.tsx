import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from "@/src/components/ui/actionsheet";
import { Button, ButtonSpinner, ButtonText } from "@/src/components/ui/button";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { ClassForm } from "@/src/features/classes/components/ClassForm";
import { ClassSubmitError } from "@/src/features/classes/components/ClassSubmitError";
import {
  mapFormValuesToClassUpdateInput,
  useClassForm,
} from "@/src/features/classes/hooks/useClassForm";
import type {
  SchoolClass,
  SchoolClassUpdateInput,
} from "@/src/features/classes/types/class.types";

type EditClassActionsheetProps = {
  schoolClass: SchoolClass | null;
  isSubmitting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSubmit: (values: SchoolClassUpdateInput) => Promise<void> | void;
};

export function EditClassActionsheet({
  schoolClass,
  isSubmitting,
  errorMessage,
  onClose,
  onSubmit,
}: EditClassActionsheetProps) {
  const isOpen = Boolean(schoolClass);
  const { control, handleSubmit, formState } = useClassForm({
    isOpen,
    schoolClass,
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    await onSubmit(mapFormValuesToClassUpdateInput(values));
  });

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop className="bg-background-950/70" />
      <ActionsheetContent className="border-outline-200 bg-background-0 px-0 pb-safe">
        <ActionsheetDragIndicatorWrapper className="pt-2">
          <ActionsheetDragIndicator className="w-20 bg-background-300" />
        </ActionsheetDragIndicatorWrapper>

        <VStack className="w-full gap-5 px-5 pb-6 pt-2">
          <VStack className="gap-2">
            <Text className="text-2xs font-bold uppercase tracking-[0.9px] text-typography-500">
              Dados da turma
            </Text>
            <Text className="text-typography-600" size="sm">
              Revise o cadastro para manter as informações consistentes.
            </Text>
          </VStack>

          <ClassForm
            control={control}
            errors={formState.errors}
            isDisabled={isSubmitting}
          />

          <ClassSubmitError message={errorMessage} />

          <VStack className="gap-2">
            <Button
              className="h-12 rounded-2xl"
              onPress={handleFormSubmit}
              isDisabled={isSubmitting}
            >
              {isSubmitting ? <ButtonSpinner /> : null}
              <ButtonText>
                {isSubmitting ? "Salvando..." : "Salvar alterações"}
              </ButtonText>
            </Button>
            <Button
              className="h-12 rounded-2xl"
              variant="outline"
              action="secondary"
              onPress={onClose}
              isDisabled={isSubmitting}
            >
              <ButtonText>Cancelar</ButtonText>
            </Button>
          </VStack>
        </VStack>
      </ActionsheetContent>
    </Actionsheet>
  );
}
