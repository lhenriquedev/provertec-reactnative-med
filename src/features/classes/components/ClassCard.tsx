import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable } from "react-native";

import { Box } from "@/src/components/ui/box";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import type { SchoolClass } from "@/src/features/classes/types/class.types";
import { RetailBadge } from "@/src/shared/components/RetailBadge";

type ClassCardProps = {
  schoolClass: SchoolClass;
  onEdit: (schoolClass: SchoolClass) => void;
  onDelete: (schoolClass: SchoolClass) => void;
};

export function ClassCard({ schoolClass, onEdit, onDelete }: ClassCardProps) {
  return (
    <Box className="rounded-md border border-outline-200 bg-background-50 p-4">
      <VStack className="gap-3">
        <HStack className="items-start justify-between gap-3">
          <VStack className="flex-1 gap-2">
            <RetailBadge
              label={schoolClass.shift}
              tone="accent"
              className="self-start border-tertiary-200 bg-tertiary-100"
              textClassName="normal-case font-semibold tracking-normal text-tertiary-700"
            />

            <VStack className="gap-1">
              <Heading size="md" className="text-typography-950">
                {schoolClass.name}
              </Heading>
              <Text className="text-typography-600" size="sm">
                Ano letivo: {schoolClass.schoolYear}
              </Text>
            </VStack>
          </VStack>

          <Box className="size-16 items-center justify-center rounded-lg border border-outline-200 bg-background-100">
            <MaterialCommunityIcons
              name="account-group-outline"
              size={24}
              color="rgb(100 116 139)"
            />
          </Box>
        </HStack>

        <HStack className="items-center gap-2 border-t border-outline-100 pt-3">
          <Pressable
            className="size-11 items-center justify-center rounded-lg border border-outline-200 bg-background-100"
            onPress={() => onEdit(schoolClass)}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={18}
              color="rgb(100 116 139)"
            />
          </Pressable>

          <Pressable
            className="size-11 items-center justify-center rounded-lg border border-outline-200 bg-background-100"
            onPress={() => onDelete(schoolClass)}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={18}
              color="rgb(148 163 184)"
            />
          </Pressable>
        </HStack>
      </VStack>
    </Box>
  );
}
