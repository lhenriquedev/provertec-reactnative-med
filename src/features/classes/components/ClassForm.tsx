import { Controller, type Control, type FieldErrors } from "react-hook-form";

import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from "@/src/components/ui/form-control";
import { Input, InputField } from "@/src/components/ui/input";
import { VStack } from "@/src/components/ui/vstack";
import type { ClassFormValues } from "@/src/features/classes/hooks/useClassForm";

type ClassFormProps = {
  control: Control<ClassFormValues>;
  errors: FieldErrors<ClassFormValues>;
  isDisabled: boolean;
};

export function ClassForm({ control, errors, isDisabled }: ClassFormProps) {
  return (
    <VStack space="md">
      <FormControl isInvalid={Boolean(errors.name)}>
        <FormControlLabel>
          <FormControlLabelText>Nome da turma</FormControlLabelText>
        </FormControlLabel>

        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <Input isDisabled={isDisabled}>
              <InputField
                placeholder="Ex.: 1º Ano A"
                value={field.value}
                onBlur={field.onBlur}
                onChangeText={field.onChange}
              />
            </Input>
          )}
        />
        {errors.name ? (
          <FormControlError>
            <FormControlErrorText>{errors.name.message}</FormControlErrorText>
          </FormControlError>
        ) : null}
      </FormControl>

      <FormControl isInvalid={Boolean(errors.shift)}>
        <FormControlLabel>
          <FormControlLabelText>Turno</FormControlLabelText>
        </FormControlLabel>

        <Controller
          control={control}
          name="shift"
          render={({ field }) => (
            <Input isDisabled={isDisabled}>
              <InputField
                placeholder="Ex.: Manhã, Tarde, Noite"
                value={field.value}
                onBlur={field.onBlur}
                onChangeText={field.onChange}
              />
            </Input>
          )}
        />
        {errors.shift ? (
          <FormControlError>
            <FormControlErrorText>
              {errors.shift.message}
            </FormControlErrorText>
          </FormControlError>
        ) : null}
      </FormControl>

      <FormControl isInvalid={Boolean(errors.schoolYear)}>
        <FormControlLabel>
          <FormControlLabelText>Ano Letivo</FormControlLabelText>
        </FormControlLabel>

        <Controller
          control={control}
          name="schoolYear"
          render={({ field }) => (
            <Input isDisabled={isDisabled}>
              <InputField
                placeholder="Ex.: 2025"
                value={field.value}
                onBlur={field.onBlur}
                onChangeText={field.onChange}
              />
            </Input>
          )}
        />
        {errors.schoolYear ? (
          <FormControlError>
            <FormControlErrorText>
              {errors.schoolYear.message}
            </FormControlErrorText>
          </FormControlError>
        ) : null}
      </FormControl>
    </VStack>
  );
}
