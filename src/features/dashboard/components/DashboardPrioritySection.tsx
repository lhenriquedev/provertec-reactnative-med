import { MaterialCommunityIcons } from "@expo/vector-icons";

import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import type { School } from "@/src/features/schools/types/school.types";

import type { ShiftSummaryItem } from "../types/dashboard.types";
import { DashboardPriorityCard } from "./DashboardPriorityCard";

interface DashboardPrioritySectionProps {
  topSchool: School | undefined;
  leadingShift: ShiftSummaryItem | undefined;
  totalClasses: number;
}

export function DashboardPrioritySection({
  topSchool,
  leadingShift,
  totalClasses,
}: DashboardPrioritySectionProps) {
  return (
    <VStack className="gap-3">
        <HStack className="items-center gap-2 px-1">
          <MaterialCommunityIcons
            name="lightning-bolt"
            size={18}
            color="#F59E0B"
          />
        <Text className="text-sm font-semibold text-typography-950">
          Prioridades do dia
        </Text>
      </HStack>

      <VStack className="gap-3">
        <DashboardPriorityCard
          icon="school"
          iconColor="#34d399"
          iconBgColor="rgba(52, 211, 153, 0.16)"
          label="Escola com mais turmas"
          title={topSchool?.name ?? "Sem escola em destaque"}
          subtitle={
            topSchool
              ? `${topSchool.classesCount} turmas cadastradas`
              : "Cadastre escolas para comparar"
          }
        />

        <DashboardPriorityCard
          icon="clock-outline"
          iconColor="#fbbf24"
          iconBgColor="rgba(251, 191, 36, 0.16)"
          label="Turno com mais turmas"
          title={leadingShift?.shift ?? "Sem turno definido"}
          subtitle={
            leadingShift
              ? `${leadingShift.total} turmas neste período`
              : "Adicione turmas para ver distribuição"
          }
        />

        <DashboardPriorityCard
          icon="account-group"
          iconColor="#60a5fa"
          iconBgColor="rgba(96, 165, 250, 0.16)"
          label="Total de turmas"
          title={`${totalClasses} turmas`}
          subtitle="Em toda a rede escolar"
        />
      </VStack>
    </VStack>
  );
}
