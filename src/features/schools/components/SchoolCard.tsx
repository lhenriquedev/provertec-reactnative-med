import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable } from "react-native";

import { Box } from "@/src/components/ui/box";
import { Button, ButtonText } from "@/src/components/ui/button";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import type { School } from "@/src/features/schools/types/school.types";
import { RetailBadge } from "@/src/shared/components/RetailBadge";

type SchoolCardProps = {
  school: School;
  onOpenDetails: (school: School) => void;
  onEdit: (school: School) => void;
  onDelete: (school: School) => void;
};

export function SchoolCard({
  school,
  onOpenDetails,
  onEdit,
  onDelete,
}: SchoolCardProps) {
  return (
    <Box className="rounded-md border border-outline-200 bg-background-50 p-4">
      <VStack className="gap-4">
        <HStack className="items-start justify-between gap-3">
          <VStack className="flex-1 gap-2">
            <RetailBadge
              label={`${school.classesCount} ${school.classesCount === 1 ? 'turma' : 'turmas'}`}
              tone="accent"
              className="self-start border-tertiary-200 bg-tertiary-100"
              textClassName="normal-case font-semibold tracking-normal text-tertiary-700"
            />

            <VStack className="gap-1">
              <Heading size="md" className="text-typography-950">
                {school.name}
              </Heading>
              <HStack className="items-start gap-1.5">
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={16}
                  color="#94A3B8"
                />
                <Text
                  className="flex-1 text-typography-600"
                  numberOfLines={2}
                  size="sm"
                >
                  {school.address}
                </Text>
              </HStack>
            </VStack>
          </VStack>

          <Box className="size-24 items-center justify-center rounded-lg border border-outline-200 bg-background-100">
            <MaterialCommunityIcons
              name="school-outline"
              size={30}
              color="#94A3B8"
            />
          </Box>
        </HStack>

        <HStack className="items-center gap-2 border-t border-outline-100 pt-3">
          <Button
            className="h-11 flex-1 rounded-lg border-0 bg-tertiary-100"
            onPress={() => onOpenDetails(school)}
          >
            <ButtonText className="text-tertiary-800">Ver detalhes</ButtonText>
          </Button>

          <Pressable
            className="size-11 items-center justify-center rounded-lg border border-outline-200 bg-background-100"
            onPress={() => onEdit(school)}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={18}
              color="#C4D0E3"
            />
          </Pressable>

          <Pressable
            className="size-11 items-center justify-center rounded-lg border border-outline-200 bg-background-100"
            onPress={() => onDelete(school)}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={18}
              color="#FCA5A5"
            />
          </Pressable>
        </HStack>
      </VStack>
    </Box>
  );
}
