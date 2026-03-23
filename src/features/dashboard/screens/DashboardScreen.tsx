import { router } from "expo-router";
import { ScrollView } from "react-native";

import { Box } from "@/src/components/ui/box";
import { Button, ButtonText } from "@/src/components/ui/button";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { useClassesQuery } from "@/src/features/classes/queries/queries";
import { useSchoolsQuery } from "@/src/features/schools/queries/queries";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";
import { MetricCard } from "@/src/shared/components/MetricCard";
import { RetailBadge } from "@/src/shared/components/RetailBadge";
import { SafeAreaView } from "react-native-safe-area-context";

const getShiftSummary = (shifts: string[]) => {
  const counts = shifts.reduce<Record<string, number>>((acc, shift) => {
    acc[shift] = (acc[shift] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([shift, total]) => ({ shift, total }))
    .sort((left, right) => right.total - left.total);
};

export function DashboardScreen() {
  const schoolsQuery = useSchoolsQuery();
  const classesQuery = useClassesQuery();

  if (schoolsQuery.isLoading || classesQuery.isLoading) {
    return <LoadingSpinner label="Montando a visao operacional" />;
  }

  if (schoolsQuery.isError || classesQuery.isError) {
    const description = [
      schoolsQuery.error?.message,
      classesQuery.error?.message,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <Box className="flex-1 bg-background-0 px-5 py-6">
        <EmptyState
          title="Nao foi possivel carregar o painel"
          description={
            description || "Tente novamente para recuperar a visao do negocio."
          }
          actionLabel="Ir para escolas"
          onAction={() => router.push("/schools")}
        />
      </Box>
    );
  }

  const schools = schoolsQuery.data ?? [];
  const classes = classesQuery.data ?? [];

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

  const totalSchools = schools.length;
  const totalClasses = classes.length;
  const averageClassesPerSchool =
    totalSchools > 0 ? totalClasses / totalSchools : 0;
  const topSchool = [...schools].sort(
    (left, right) => right.classesCount - left.classesCount,
  )[0];
  const shiftSummary = getShiftSummary(
    classes.map((schoolClass) => schoolClass.shift),
  );
  const leadingShift = shiftSummary[0];
  const highlightedSchools = [...schools]
    .sort((left, right) => right.classesCount - left.classesCount)
    .slice(0, 3);
  const totalClassItems = Math.max(totalClasses, 1);

  return (
    <SafeAreaView className="flex-1 bg-background-0">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 20 }}
      >
        <Box className="rounded-[32px] border border-tertiary-300 bg-tertiary-100 px-5 py-6">
          <VStack className="gap-5">
            <VStack className="gap-2">
              <RetailBadge label="Gerenciamento Escolar" tone="accent" />
              <Heading className="text-typography-950" size="2xl">
                Escolas, turmas e turnos em um so painel.
              </Heading>
              <Text className="text-typography-700" size="sm">
                Acompanhe as unidades, identifique a escola com mais turmas e
                encontre rapido onde ainda e necessario criar classes.
              </Text>
            </VStack>

            <HStack className="flex-wrap gap-3">
              <Button onPress={() => router.push("/schools")}>
                <ButtonText>Abrir escolas</ButtonText>
              </Button>
              <Button
                action="secondary"
                variant="outline"
                onPress={() => {
                  if (topSchool) {
                    router.push(`/schools/${topSchool.id}` as never);
                  }
                }}
              >
                <ButtonText>Escola em foco</ButtonText>
              </Button>
            </HStack>
          </VStack>
        </Box>

        <HStack className="flex-wrap gap-3">
          <MetricCard
            title="Escolas ativas"
            value={String(totalSchools)}
            helper={
              topSchool
                ? `${topSchool.name} lidera com ${topSchool.classesCount} turmas`
                : "Sem destaque ainda"
            }
            badge="rede"
            tone="accent"
            className="min-w-[48%]"
          />
          <MetricCard
            title="Turmas cadastradas"
            value={String(totalClasses)}
            helper={
              leadingShift
                ? `${leadingShift.shift} e o maior turno`
                : "Crie a primeira turma"
            }
            badge="turmas"
            className="min-w-[48%]"
          />
          <MetricCard
            title="Media por escola"
            value={`${averageClassesPerSchool.toFixed(1)} turmas`}
            helper="Media atual de turmas por unidade"
            badge="ritmo"
            tone="success"
            className="min-w-[48%]"
          />
          <MetricCard
            title="Turnos oferecidos"
            value={String(shiftSummary.length)}
            helper="Diversidade de horarios na rede"
            badge="horarios"
            className="min-w-[48%]"
          />
        </HStack>

        <Box className="rounded-[28px] border border-outline-200 bg-background-50 p-5">
          <VStack className="gap-4">
            <VStack className="gap-1">
              <Text className="text-2xs font-bold uppercase tracking-[0.9px] text-typography-500">
                Destaques da operacao
              </Text>
              <Heading size="lg">Onde agir primeiro hoje</Heading>
            </VStack>

            <VStack className="gap-3">
              <Box className="rounded-2xl border border-outline-200 bg-background-0 px-4 py-4">
                <VStack className="gap-1">
                  <RetailBadge label="Escola com mais turmas" tone="success" />
                  <Heading size="md">
                    {topSchool?.name ?? "Sem escola em destaque"}
                  </Heading>
                  <Text className="text-typography-600" size="sm">
                    {topSchool
                      ? `${topSchool.classesCount} turmas cadastradas e maior cobertura da rede.`
                      : "Cadastre escolas para comparar a operacao."}
                  </Text>
                </VStack>
              </Box>

              <Box className="rounded-2xl border border-outline-200 bg-background-0 px-4 py-4">
                <VStack className="gap-1">
                  <RetailBadge label="Turno lider" tone="warning" />
                  <Heading size="md">
                    {leadingShift?.shift ?? "Sem turno lider"}
                  </Heading>
                  <Text className="text-typography-600" size="sm">
                    {leadingShift
                      ? `${leadingShift.total} turmas concentram hoje a maior parte das classes.`
                      : "Adicione turmas para enxergar a distribuicao por turno."}
                  </Text>
                </VStack>
              </Box>

              <Box className="rounded-2xl border border-outline-200 bg-background-0 px-4 py-4">
                <VStack className="gap-1">
                  <RetailBadge label="Total de turmas" tone="accent" />
                  <Heading size="md">{totalClasses} turmas</Heading>
                  <Text className="text-typography-600" size="sm">
                    Somatorio das turmas cadastradas em toda a rede escolar.
                  </Text>
                </VStack>
              </Box>
            </VStack>
          </VStack>
        </Box>

        <Box className="rounded-[28px] border border-outline-200 bg-background-50 p-5">
          <VStack className="gap-4">
            <VStack className="gap-1">
              <Text className="text-2xs font-bold uppercase tracking-[0.9px] text-typography-500">
                Escolas em foco
              </Text>
              <Heading size="lg">Rede prioritaria</Heading>
            </VStack>

            <VStack className="gap-3">
              {highlightedSchools.map((school, index) => (
                <Box
                  key={school.id}
                  className="rounded-2xl border border-outline-200 bg-background-0 px-4 py-4"
                >
                  <VStack className="gap-3">
                    <HStack className="items-start justify-between gap-3">
                      <VStack className="flex-1 gap-1">
                        <HStack className="items-center gap-2">
                          <RetailBadge
                            tone={index === 0 ? "accent" : "neutral"}
                          >
                            #{index + 1}
                          </RetailBadge>
                          <Heading size="md">{school.name}</Heading>
                        </HStack>
                        <Text className="text-typography-600" size="sm">
                          {school.address}
                        </Text>
                      </VStack>

                      <RetailBadge
                        tone={school.classesCount > 0 ? "success" : "warning"}
                      >
                        {school.classesCount} turmas
                      </RetailBadge>
                    </HStack>

                    <Button
                      action="secondary"
                      variant="outline"
                      onPress={() =>
                        router.push(`/schools/${school.id}` as never)
                      }
                    >
                      <ButtonText>Ver detalhes da escola</ButtonText>
                    </Button>
                  </VStack>
                </Box>
              ))}
            </VStack>
          </VStack>
        </Box>

        <Box className="rounded-[28px] border border-outline-200 bg-background-50 p-5">
          <VStack className="gap-4">
            <VStack className="gap-1">
              <Text className="text-2xs font-bold uppercase tracking-[0.9px] text-typography-500">
                Distribuicao por turno
              </Text>
              <Heading size="lg">Turmas por periodo</Heading>
            </VStack>

            <VStack className="gap-3">
              {shiftSummary.slice(0, 4).map((item) => {
                const share = item.total / totalClassItems;

                return (
                  <VStack
                    key={item.shift}
                    className="gap-2 rounded-2xl border border-outline-200 bg-background-0 px-4 py-4"
                  >
                    <HStack className="items-center justify-between gap-3">
                      <Text bold size="sm">
                        {item.shift}
                      </Text>
                      <RetailBadge tone="neutral">
                        {item.total} turmas
                      </RetailBadge>
                    </HStack>

                    <Box className="h-2 rounded-full bg-background-200">
                      <Box
                        className="h-2 rounded-full bg-tertiary-500"
                        style={{ width: `${Math.max(share * 100, 8)}%` }}
                      />
                    </Box>

                    <Text className="text-typography-600" size="sm">
                      {(share * 100).toFixed(0)}% das turmas atuais.
                    </Text>
                  </VStack>
                );
              })}
            </VStack>
          </VStack>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
