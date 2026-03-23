import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { getSchoolFormDefaultValues } from "@/src/domain/schools/get-school-form-default-values";
import { schoolInputSchema } from "@/src/domain/schools/schemas";
import type { SchoolInput } from "@/src/features/schools/types/school.types";

type UseSchoolFormParams = {
  isOpen: boolean;
  school?: Partial<Pick<SchoolInput, "name" | "address">> | null;
};

export const useSchoolForm = ({ isOpen, school }: UseSchoolFormParams) => {
  const form = useForm<SchoolInput>({
    resolver: zodResolver(schoolInputSchema),
    defaultValues: getSchoolFormDefaultValues(school),
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    form.reset(getSchoolFormDefaultValues(school));
  }, [form, isOpen, school]);

  return form;
};
