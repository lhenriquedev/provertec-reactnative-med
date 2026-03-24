import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable } from "react-native";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";

import type { HighlightedSchool } from "../types/dashboard.types";

interface DashboardHighlightedSchoolsProps {
  schools: HighlightedSchool[];
  onViewSchool: (school: HighlightedSchool) => void;
  onViewAll: () => void;
}

export function DashboardHighlightedSchools({
  schools,
  onViewSchool,
  onViewAll,
}: DashboardHighlightedSchoolsProps) {
  return (
    <VStack className="gap-3">
      <HStack className="items-center justify-between px-1">
        <HStack className="items-center gap-2">
          <MaterialCommunityIcons
            name="office-building"
            size={18}
            color="#D9EA19"
          />
          <Text className="text-sm font-semibold text-typography-950">
            Escolas em destaque
          </Text>
        </HStack>
        <Pressable
          className="rounded-lg px-2 py-1 active:bg-background-800"
          onPress={onViewAll}
        >
          <Text className="text-xs font-medium text-primary-400">
            Ver todas
          </Text>
        </Pressable>
      </HStack>

      <VStack className="gap-2">
        {schools.map((school) => (
          <Pressable
            key={school.id}
            className="rounded-2xl border border-outline-200 bg-background-50 p-4 active:bg-background-100"
            onPress={() => onViewSchool(school)}
          >
            <HStack className="items-center gap-3">
              <Box
                className="size-10 items-center justify-center rounded-full"
                style={{
                  backgroundColor: school.rank === 1 ? "#1A1E1E" : "#2A2E30",
                }}
              >
                <Text
                  className="text-sm font-bold"
                  style={{
                    color: school.rank === 1 ? "#D9EA19" : "#A0A5AB",
                  }}
                >
                  #{school.rank}
                </Text>
              </Box>
              <VStack className="flex-1 gap-0.5">
                <Text className="text-sm font-semibold text-typography-950">
                  {school.name}
                </Text>
                <Text className="text-xs text-typography-600">
                  {school.address}
                </Text>
              </VStack>
              <Box className="items-center justify-center rounded-lg bg-background-100 px-2 py-1">
                <Text className="text-xs font-medium text-primary-400">
                  {school.classesCount}
                </Text>
              </Box>
            </HStack>
          </Pressable>
        ))}
      </VStack>
    </VStack>
  );
}
