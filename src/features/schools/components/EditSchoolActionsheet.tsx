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
import { SchoolForm } from "@/src/features/schools/components/SchoolForm";
import { SchoolSubmitError } from "@/src/features/schools/components/SchoolSubmitError";
import { useSchoolForm } from "@/src/features/schools/hooks/useSchoolForm";
import type {
  School,
  SchoolInput,
} from "@/src/features/schools/types/school.types";
import { getSchoolSubmitLabel } from "@/src/features/schools/utils/getSchoolSubmitLabel";

type EditSchoolActionsheetProps = {
  school: School | null;
  isSubmitting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSubmit: (values: SchoolInput) => Promise<void> | void;
};

export function EditSchoolActionsheet({
  school,
  isSubmitting,
  errorMessage,
  onClose,
  onSubmit,
}: EditSchoolActionsheetProps) {
  const isOpen = Boolean(school);
  const { control, handleSubmit, formState } = useSchoolForm({ isOpen, school });

  const handleFormSubmit = handleSubmit(async (values) => {
    await onSubmit(values);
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
              Dados da unidade escolar
            </Text>
            <Text className="text-typography-600" size="sm">
              Mantenha nome e endereço sincronizados com a realidade.
            </Text>
          </VStack>

          <SchoolForm
            control={control}
            errors={formState.errors}
            isDisabled={isSubmitting}
          />

          <SchoolSubmitError message={errorMessage} />

          <VStack className="gap-2">
            <Button
              className="h-12 rounded-2xl"
              onPress={handleFormSubmit}
              isDisabled={isSubmitting}
            >
              {isSubmitting ? <ButtonSpinner /> : null}
              <ButtonText>
                {getSchoolSubmitLabel("edit", isSubmitting)}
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
