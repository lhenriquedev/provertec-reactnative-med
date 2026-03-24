import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";

import type { DashboardMetrics } from "../types/dashboard.types";

interface DashboardMetricsGridProps {
  metrics: DashboardMetrics;
}

export function DashboardMetricsGrid({ metrics }: DashboardMetricsGridProps) {
  const { totalSchools, totalClasses, averageClassesPerSchool, shiftCount } =
    metrics;

  return (
    <VStack className="gap-3">
      <HStack className="items-center gap-2 px-1">
        <MaterialCommunityIcons name="chart-line" size={18} color="#D9EA19" />
        <Text className="text-sm font-semibold text-typography-950">
          Métricas da rede
        </Text>
      </HStack>

      <Box className="rounded-2xl border border-outline-200 bg-background-50 p-4">
        <HStack className="flex-wrap">
          <VStack className="w-1/2 p-2">
            <Text className="text-2xl font-bold text-primary-400">
              {totalSchools}
            </Text>
            <Text className="text-xs text-typography-600">Escolas ativas</Text>
          </VStack>
          <VStack className="w-1/2 p-2">
            <Text className="text-2xl font-bold text-primary-400">
              {totalClasses}
            </Text>
            <Text className="text-xs text-typography-600">
              Turmas cadastradas
            </Text>
          </VStack>
          <VStack className="w-1/2 p-2">
            <Text className="text-2xl font-bold text-primary-400">
              {averageClassesPerSchool.toFixed(1)}
            </Text>
            <Text className="text-xs text-typography-600">
              Média por escola
            </Text>
          </VStack>
          <VStack className="w-1/2 p-2">
            <Text className="text-2xl font-bold text-primary-400">
              {shiftCount}
            </Text>
            <Text className="text-xs text-typography-600">Turnos ativos</Text>
          </VStack>
        </HStack>
      </Box>
    </VStack>
  );
}
