import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";

import type { ShiftSummaryItem } from "../types/dashboard.types";

interface DashboardShiftDistributionProps {
  shiftSummary: ShiftSummaryItem[];
  totalClasses: number;
}

export function DashboardShiftDistribution({
  shiftSummary,
  totalClasses,
}: DashboardShiftDistributionProps) {
  const totalClassItems = Math.max(totalClasses, 1);

  return (
    <VStack className="gap-3">
      <HStack className="items-center gap-2 px-1">
        <MaterialCommunityIcons name="timetable" size={18} color="#D9EA19" />
        <Text className="text-sm font-semibold text-typography-950">
          Distribuição por turno
        </Text>
      </HStack>

      <Box className="rounded-2xl border border-outline-200 bg-background-50 p-4">
        <VStack className="gap-4">
          {shiftSummary.slice(0, 4).map((item) => {
            const share = item.total / totalClassItems;
            const percentage = Math.round(share * 100);

            return (
              <VStack key={item.shift} className="gap-2">
                <HStack className="items-center justify-between">
                  <Text className="text-sm font-medium text-typography-950">
                    {item.shift}
                  </Text>
                  <HStack className="items-center gap-2">
                    <Text className="text-xs text-typography-600">
                      {item.total} turmas
                    </Text>
                    <Text className="text-xs font-bold text-primary-400">
                      {percentage}%
                    </Text>
                  </HStack>
                </HStack>
                <Box className="h-2 rounded-full bg-background-200">
                  <Box
                    className="h-2 rounded-full bg-primary-500"
                    style={{ width: `${Math.max(percentage, 4)}%` }}
                  />
                </Box>
              </VStack>
            );
          })}
        </VStack>
      </Box>
    </VStack>
  );
}
