import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { Button, ButtonText } from "@/src/components/ui/button";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { CreateClassActionsheet } from "@/src/features/classes/components/CreateClassActionsheet";
import { useClasses } from "@/src/features/classes/hooks/useClasses";
import type {
  SchoolClass,
  SchoolClassInput,
} from "@/src/features/classes/types/class.types";
import { DeleteSchoolAlertDialog } from "@/src/features/schools/components/DeleteSchoolAlertDialog";
import { EditSchoolActionsheet } from "@/src/features/schools/components/EditSchoolActionsheet";
import {
  useSchoolDetails,
  useSchools,
} from "@/src/features/schools/hooks/useSchools";
import type { SchoolInput } from "@/src/features/schools/types/school.types";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";
import { RetailBadge } from "@/src/shared/components/RetailBadge";

import { getSchoolErrorMessage } from "@/src/features/schools/utils/getSchoolErrorMessage";

const getShiftIcon = (shift: string) => {
  switch (shift.toLowerCase()) {
    case "manha":
      return "weather-sunny";
    case "tarde":
      return "weather-partly-cloudy";
    case "noite":
      return "weather-night";
    default:
      return "school";
  }
};

type SchoolClassPreviewRowProps = {
  schoolClass: SchoolClass;
  onPress: (schoolClass: SchoolClass) => void;
};

function SchoolClassPreviewRow({
  schoolClass,
  onPress,
}: SchoolClassPreviewRowProps) {
  return (
    <Pressable
      className="rounded-md border border-outline-200 bg-background-50 px-4 py-3 active:opacity-90"
      onPress={() => onPress(schoolClass)}
    >
      <HStack className="items-center gap-3">
        <Box className="size-14 items-center justify-center rounded-2xl bg-tertiary-100">
          <MaterialCommunityIcons
            name={getShiftIcon(schoolClass.shift)}
            size={22}
            color="rgb(59 30 138)"
          />
        </Box>

        <VStack className="flex-1 gap-1">
          <Text bold className="text-typography-950" size="sm">
            {schoolClass.name}
          </Text>
          <Text className="text-typography-500" size="xs">
            {schoolClass.shift}
          </Text>
          <Text className="text-tertiary-700" size="sm">
            Ano letivo: {schoolClass.schoolYear}
          </Text>
        </VStack>

        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color="rgb(148 163 184)"
        />
      </HStack>
    </Pressable>
  );
}

export function SchoolDetailScreen() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const schoolId = typeof params.id === "string" ? params.id : "";
  const schoolQuery = useSchoolDetails(schoolId);
  const { updateSchoolMutation, deleteSchoolMutation } = useSchools();
  const { classesQuery, createClassMutation } = useClasses({ schoolId });
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isCreateClassOpen, setIsCreateClassOpen] = useState(false);

  const school = schoolQuery.data;
  const classes = classesQuery.data ?? [];
  const previewClasses = classes.slice(0, 3);

  const hasClassInsights = classes.length > 0;

  const handleEdit = async (values: SchoolInput) => {
    if (!school) return;
    await updateSchoolMutation.mutateAsync({
      schoolId: school.id,
      schoolInput: values,
    });
    setIsEditOpen(false);
  };

  const handleCreateClass = async (values: SchoolClassInput) => {
    await createClassMutation.mutateAsync(values);
    createClassMutation.reset();
    setIsCreateClassOpen(false);
  };

  const handleDelete = async () => {
    if (!school) return;
    await deleteSchoolMutation.mutateAsync(school.id);
    setIsDeleteOpen(false);
    router.replace("/schools");
  };

  if (schoolQuery.isLoading) {
    return <LoadingSpinner label="Carregando a escola" />;
  }

  if (schoolQuery.isError || !school) {
    return (
      <Box className="flex-1 bg-background-0 px-5 py-5">
        <EmptyState
          title="Escola nao encontrada"
          description={
            schoolQuery.error
              ? getSchoolErrorMessage(schoolQuery.error)
              : "Nao foi possivel localizar os dados da escola."
          }
          actionLabel="Voltar para escolas"
          onAction={() => router.replace("/schools")}
        />
      </Box>
    );
  }

  return (
    <>
      <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
        <Box className="flex-1 bg-background-0">
          <ScrollView
            stickyHeaderIndices={[0]}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 144 }}
          >
            <Box className="border-b border-outline-300 bg-background-0 px-5 py-4">
              <HStack className="items-center gap-3">
                <Pressable
                  className="size-10 items-center justify-center rounded-full bg-background-50 active:opacity-80"
                  onPress={() => router.back()}
                >
                  <MaterialCommunityIcons
                    name="arrow-left"
                    size={22}
                    color="rgb(15 23 42)"
                  />
                </Pressable>

                <Heading className="flex-1" size="md">
                  {school.name}
                </Heading>
              </HStack>
            </Box>

            <VStack className="gap-5 px-5 pb-8 pt-5">
              <Box className="rounded-md border border-tertiary-200 bg-background-50 px-5 py-5">
                <VStack className="gap-5">
                  <HStack className="items-center gap-4">
                    <Box className="size-24 items-center justify-center rounded-md bg-tertiary-100">
                      <MaterialCommunityIcons
                        name="school-outline"
                        size={38}
                        color="rgb(59 30 138)"
                      />
                    </Box>

                    <VStack className="flex-1 gap-2">
                      <VStack className="gap-1">
                        <Heading size="lg">{school.name}</Heading>
                        <HStack className="items-start gap-2">
                          <MaterialCommunityIcons
                            name="map-marker-outline"
                            size={16}
                            color="rgb(100 116 139)"
                          />
                          <Text
                            className="flex-1 text-typography-600"
                            size="sm"
                          >
                            {school.address}
                          </Text>
                        </HStack>
                      </VStack>

                      <HStack className="flex-wrap gap-2">
                        <RetailBadge
                          label={`${classes.length} turmas cadastradas`}
                          tone="accent"
                          className="border-tertiary-200 bg-tertiary-100"
                          textClassName="normal-case tracking-normal"
                        />
                        <RetailBadge
                          label={
                            hasClassInsights
                              ? "Turmas ativas"
                              : "Sem turmas"
                          }
                          tone={hasClassInsights ? "success" : "warning"}
                        />
                      </HStack>
                    </VStack>
                  </HStack>

                  <HStack className="gap-2">
                    <Button
                      className="flex-1 rounded-2xl"
                      onPress={() => setIsEditOpen(true)}
                    >
                      <ButtonText>Editar escola</ButtonText>
                    </Button>

                    <Button
                      className="rounded-2xl flex-1"
                      variant="outline"
                      action="negative"
                      onPress={() => setIsDeleteOpen(true)}
                    >
                      <ButtonText>Excluir escola</ButtonText>
                    </Button>
                  </HStack>
                </VStack>
              </Box>

              <VStack className="gap-3">
                <HStack className="items-center justify-between">
                  <Text bold className="text-typography-950" size="lg">
                    Turmas da escola
                  </Text>
                  <Button
                    action="primary"
                    variant="link"
                    onPress={() =>
                      router.push(`/schools/${school.id}/classes` as never)
                    }
                  >
                    <ButtonText>Ver todas</ButtonText>
                  </Button>
                </HStack>

                {classesQuery.isLoading ? (
                  <Box className="rounded-md border border-outline-200 bg-background-50 px-5 py-6">
                    <Text className="text-typography-600" size="sm">
                      Carregando as turmas desta unidade...
                    </Text>
                  </Box>
                ) : null}

                {classesQuery.isError ? (
                  <Box className="rounded-md border border-error-200 bg-error-50 px-5 py-5">
                    <VStack className="gap-3">
                      <Text className="text-error-700" size="sm">
                        Nao foi possivel carregar a previa das turmas.
                      </Text>
                      <Button
                        variant="outline"
                        action="negative"
                        onPress={() => {
                          void classesQuery.refetch();
                        }}
                      >
                        <ButtonText>Tentar novamente</ButtonText>
                      </Button>
                    </VStack>
                  </Box>
                ) : null}

                {!classesQuery.isLoading &&
                !classesQuery.isError &&
                previewClasses.length === 0 ? (
                  <EmptyState
                    title="Nenhuma turma nesta escola"
                    description="Use o botao flutuante para cadastrar a primeira turma desta unidade."
                    actionLabel="Nova turma"
                    onAction={() => setIsCreateClassOpen(true)}
                  />
                ) : null}

                {!classesQuery.isLoading && !classesQuery.isError ? (
                  <VStack className="gap-3">
                    {previewClasses.map((schoolClass) => (
                      <SchoolClassPreviewRow
                        key={schoolClass.id}
                        schoolClass={schoolClass}
                        onPress={(selectedClass) =>
                          router.push(
                            `/schools/${school.id}/classes/${selectedClass.id}` as never,
                          )
                        }
                      />
                    ))}
                  </VStack>
                ) : null}
              </VStack>
            </VStack>
          </ScrollView>

          {!classesQuery.isError ? (
            <Pressable
              className="absolute bottom-4 right-5 size-14 items-center justify-center rounded-full bg-primary-500 active:opacity-90"
              style={{
                boxShadow: "0px 12px 24px rgba(59, 30, 138, 0.28)",
              }}
              onPress={() => setIsCreateClassOpen(true)}
            >
              <MaterialCommunityIcons name="plus" size={28} color="white" />
            </Pressable>
          ) : null}
        </Box>
      </SafeAreaView>

      <EditSchoolActionsheet
        school={isEditOpen ? school : null}
        isSubmitting={updateSchoolMutation.isPending}
        errorMessage={
          updateSchoolMutation.error
            ? getSchoolErrorMessage(updateSchoolMutation.error)
            : null
        }
        onClose={() => {
          updateSchoolMutation.reset();
          setIsEditOpen(false);
        }}
        onSubmit={handleEdit}
      />

      <DeleteSchoolAlertDialog
        school={isDeleteOpen ? school : null}
        isDeleting={deleteSchoolMutation.isPending}
        errorMessage={
          deleteSchoolMutation.error
            ? getSchoolErrorMessage(deleteSchoolMutation.error)
            : null
        }
        onClose={() => {
          deleteSchoolMutation.reset();
          setIsDeleteOpen(false);
        }}
        onConfirm={handleDelete}
      />

      <CreateClassActionsheet
        schoolId={school.id}
        isOpen={isCreateClassOpen}
        isSubmitting={createClassMutation.isPending}
        errorMessage={
          createClassMutation.error
            ? "Nao foi possivel salvar a turma."
            : null
        }
        onClose={() => {
          createClassMutation.reset();
          setIsCreateClassOpen(false);
        }}
        onSubmit={handleCreateClass}
      />
    </>
  );
}
