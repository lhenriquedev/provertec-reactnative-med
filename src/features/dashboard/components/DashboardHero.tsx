import { Pressable } from "react-native";

import { Box } from "@/src/components/ui/box";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import type { School } from "@/src/features/schools/types/school.types";

interface DashboardHeroProps {
  totalSchools: number;
  totalClasses: number;
  shiftCount: number;
  topSchool: School | undefined;
  onViewSchools: () => void;
  onViewTopSchool: () => void;
}

export function DashboardHero({
  totalSchools,
  totalClasses,
  shiftCount,
  topSchool,
  onViewSchools,
  onViewTopSchool,
}: DashboardHeroProps) {
  return (
    <Box className="rounded-3xl border border-outline-200 bg-background-50 p-6">
      <VStack className="gap-4">
        <HStack className="items-center justify-between">
          <Box className="rounded-full border border-primary-500 px-3 py-1.5">
            <Text className="text-xs font-semibold text-primary-300">
              {totalSchools} escolas • {totalClasses} turmas • {shiftCount} turnos
            </Text>
          </Box>
        </HStack>

        <VStack className="gap-2">
          <Heading className="text-white" size="2xl">
            Painel de Gestão
          </Heading>
          <Text className="text-typography-700" size="sm">
            Acompanhe sua rede escolar em tempo real. Veja as prioridades do
            dia e tome decisões rápidas.
          </Text>
        </VStack>

        <HStack className="gap-3">
          <Pressable
            className="flex-1 items-center justify-center rounded-xl bg-primary-500 py-3"
            onPress={onViewSchools}
          >
            <Text className="text-sm font-semibold text-typography-950">
              Ver escolas
            </Text>
          </Pressable>
          {topSchool && (
            <Pressable
              className="flex-1 items-center justify-center rounded-xl border border-outline-300 bg-background-100 py-3"
              onPress={onViewTopSchool}
            >
              <Text className="text-sm font-semibold text-tertiary-700">
                Escola líder
              </Text>
            </Pressable>
          )}
        </HStack>
      </VStack>
    </Box>
  );
}
