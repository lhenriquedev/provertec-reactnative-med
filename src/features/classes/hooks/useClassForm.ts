import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import type {
  SchoolClass,
  SchoolClassInput,
  SchoolClassUpdateInput,
} from "@/src/features/classes/types/class.types";

const classFormSchema = z.object({
  name: z.string().trim().min(1, "Informe o nome da turma."),
  shift: z.string().trim().min(1, "Informe o turno da turma."),
  schoolYear: z.string().trim().min(1, "Informe o ano letivo."),
});

export type ClassFormValues = z.infer<typeof classFormSchema>;

type UseClassFormParams = {
  isOpen: boolean;
  schoolClass?: SchoolClass | null;
};

const getClassFormDefaultValues = (
  schoolClass?: SchoolClass | null
): ClassFormValues => ({
  name: schoolClass?.name ?? "",
  shift: schoolClass?.shift ?? "",
  schoolYear: schoolClass?.schoolYear ?? "",
});

export const mapFormValuesToClassInput = (
  values: ClassFormValues,
  schoolId: string
): SchoolClassInput => ({
  name: values.name.trim(),
  shift: values.shift.trim(),
  schoolYear: values.schoolYear.trim(),
  schoolId: schoolId.trim(),
});

export const mapFormValuesToClassUpdateInput = (
  values: ClassFormValues
): SchoolClassUpdateInput => ({
  name: values.name.trim(),
  shift: values.shift.trim(),
  schoolYear: values.schoolYear.trim(),
});

export const useClassForm = ({ isOpen, schoolClass }: UseClassFormParams) => {
  const form = useForm<ClassFormValues>({
    resolver: zodResolver(classFormSchema),
    defaultValues: getClassFormDefaultValues(schoolClass),
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    form.reset(getClassFormDefaultValues(schoolClass));
  }, [form, isOpen, schoolClass]);

  return form;
};
