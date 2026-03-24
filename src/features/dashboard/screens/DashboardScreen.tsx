import { router } from "expo-router";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { EmptyState } from "@/src/shared/components/EmptyState";

import { DashboardHero } from "../components/DashboardHero";
import { DashboardHighlightedSchools } from "../components/DashboardHighlightedSchools";
import { DashboardMetricsGrid } from "../components/DashboardMetricsGrid";
import { DashboardPrioritySection } from "../components/DashboardPrioritySection";
import { DashboardScreenSkeleton } from "../components/DashboardScreenSkeleton";
import { DashboardShiftDistribution } from "../components/DashboardShiftDistribution";
import { useDashboardData } from "../hooks/useDashboardData";
import { useDashboardNavigation } from "../hooks/useDashboardNavigation";

export function DashboardScreen() {
  const {
    schools,
    classes,
    metrics,
    topSchool,
    shiftSummary,
    leadingShift,
    highlightedSchools,
    isLoading,
    isError,
    error,
  } = useDashboardData();

  const { onViewSchools, onViewTopSchool, onViewSchool, onViewAllSchools } =
    useDashboardNavigation();

  if (isLoading) {
    return <DashboardScreenSkeleton />;
  }

  if (isError) {
    return (
      <Box className="flex-1 bg-background-0 px-5 py-6">
        <EmptyState
          title="Não foi possível carregar o painel"
          description={
            error?.message ??
            "Tente novamente para recuperar a visão do negócio."
          }
          actionLabel="Ir para escolas"
          onAction={() => router.push("/schools")}
        />
      </Box>
    );
  }

  if (schools.length === 0 && classes.length === 0) {
    return (
      <Box className="flex-1 bg-background-0 px-5 py-6">
        <EmptyState
          title="Seu painel escolar começa pelas escolas"
          description="Crie a primeira escola para acompanhar as turmas e gerenciar as unidades educacionais."
          actionLabel="Cadastrar escola"
          onAction={() => router.push("/schools")}
        />
      </Box>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-0">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 32,
          gap: 16,
        }}
      >
        <DashboardHero
          totalSchools={metrics.totalSchools}
          totalClasses={metrics.totalClasses}
          shiftCount={metrics.shiftCount}
          topSchool={topSchool}
          onViewSchools={onViewSchools}
          onViewTopSchool={() => onViewTopSchool(topSchool)}
        />

        <DashboardPrioritySection
          topSchool={topSchool}
          leadingShift={leadingShift}
          totalClasses={metrics.totalClasses}
        />

        <DashboardMetricsGrid metrics={metrics} />

        <DashboardHighlightedSchools
          schools={highlightedSchools}
          onViewSchool={(school) => onViewSchool(school)}
          onViewAll={onViewAllSchools}
        />

        <DashboardShiftDistribution
          shiftSummary={shiftSummary}
          totalClasses={metrics.totalClasses}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
