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
import { DeleteClassAlertDialog } from "@/src/features/classes/components/DeleteClassAlertDialog";
import { EditClassActionsheet } from "@/src/features/classes/components/EditClassActionsheet";
import {
  useClassDetails,
  useClasses,
} from "@/src/features/classes/hooks/useClasses";
import type { SchoolClassUpdateInput } from "@/src/features/classes/types/class.types";
import { useSchoolDetails } from "@/src/features/schools/hooks/useSchools";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";
import { RetailBadge } from "@/src/shared/components/RetailBadge";

import { getClassErrorMessage } from "@/src/features/classes/utils/getClassErrorMessage";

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

const getShiftColor = (shift: string) => {
  switch (shift.toLowerCase()) {
    case "manha":
      return "bg-orange-100";
    case "tarde":
      return "bg-blue-100";
    case "noite":
      return "bg-indigo-100";
    default:
      return "bg-gray-100";
  }
};

export function ClassDetailScreen() {
  const params = useLocalSearchParams<{
    id?: string | string[];
    classId?: string | string[];
  }>();
  const schoolId = typeof params.id === "string" ? params.id : "";
  const classId = typeof params.classId === "string" ? params.classId : "";

  const schoolQuery = useSchoolDetails(schoolId);
  const classQuery = useClassDetails(classId);
  const { updateClassMutation, deleteClassMutation } = useClasses({ schoolId });

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const school = schoolQuery.data;
  const schoolClass = classQuery.data;

  const handleEdit = async (values: SchoolClassUpdateInput) => {
    if (!schoolClass) return;
    await updateClassMutation.mutateAsync({
      classId: schoolClass.id,
      classInput: values,
    });
    setIsEditOpen(false);
  };

  const handleDelete = async () => {
    if (!schoolClass) return;
    await deleteClassMutation.mutateAsync(schoolClass.id);
    setIsDeleteOpen(false);
    router.back();
  };

  if (classQuery.isLoading || schoolQuery.isLoading) {
    return <LoadingSpinner label="Carregando turma" />;
  }

  if (classQuery.isError || !schoolClass) {
    return (
      <Box className="flex-1 bg-background-0 px-5 py-5">
        <EmptyState
          title="Turma não encontrada"
          description={
            classQuery.error
              ? getClassErrorMessage(classQuery.error)
              : "Não foi possível localizar os dados da turma."
          }
          actionLabel="Voltar"
          onAction={() => router.back()}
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
                  Turma
                </Heading>
              </HStack>
            </Box>

            <VStack className="gap-5 px-5 pb-8 pt-5">
              <Box className="rounded-md border border-tertiary-200 bg-background-50 px-5 py-5">
                <VStack className="gap-5">
                  <HStack className="items-center gap-4">
                    <Box
                      className={`size-24 items-center justify-center rounded-md ${getShiftColor(schoolClass.shift)}`}
                    >
                      <MaterialCommunityIcons
                        name={getShiftIcon(schoolClass.shift)}
                        size={38}
                        color="rgb(59 30 138)"
                      />
                    </Box>

                    <VStack className="flex-1 gap-2">
                      <VStack className="gap-1">
                        <Heading size="lg">{schoolClass.name}</Heading>
                        <HStack className="items-start gap-2">
                          <MaterialCommunityIcons
                            name="school-outline"
                            size={16}
                            color="rgb(100 116 139)"
                          />
                          <Text
                            className="flex-1 text-typography-600"
                            size="sm"
                          >
                            {school?.name ?? "Escola"}
                          </Text>
                        </HStack>
                      </VStack>

                      <HStack className="flex-wrap gap-2">
                        <RetailBadge
                          label={schoolClass.shift}
                          tone="accent"
                          className="border-tertiary-200 bg-tertiary-100"
                          textClassName="normal-case tracking-normal"
                        />
                        <RetailBadge
                          label={`Ano: ${schoolClass.schoolYear}`}
                          tone="neutral"
                        />
                      </HStack>
                    </VStack>
                  </HStack>

                  <VStack className="gap-3">
                    <HStack className="items-center gap-3">
                      <MaterialCommunityIcons
                        name="calendar"
                        size={20}
                        color="rgb(100 116 139)"
                      />
                      <VStack className="flex-1">
                        <Text className="text-typography-500" size="xs">
                          Ano Letivo
                        </Text>
                        <Text className="text-typography-900" size="sm">
                          {schoolClass.schoolYear}
                        </Text>
                      </VStack>
                    </HStack>

                    <HStack className="items-center gap-3">
                      <MaterialCommunityIcons
                        name="clock-outline"
                        size={20}
                        color="rgb(100 116 139)"
                      />
                      <VStack className="flex-1">
                        <Text className="text-typography-500" size="xs">
                          Turno
                        </Text>
                        <Text className="text-typography-900" size="sm">
                          {schoolClass.shift}
                        </Text>
                      </VStack>
                    </HStack>

                    <HStack className="items-center gap-3">
                      <MaterialCommunityIcons
                        name="map-marker-outline"
                        size={20}
                        color="rgb(100 116 139)"
                      />
                      <VStack className="flex-1">
                        <Text className="text-typography-500" size="xs">
                          Escola
                        </Text>
                        <Text className="text-typography-900" size="sm">
                          {school?.name ?? "-"}
                        </Text>
                      </VStack>
                    </HStack>

                    <HStack className="items-center gap-3">
                      <MaterialCommunityIcons
                        name="identifier"
                        size={20}
                        color="rgb(100 116 139)"
                      />
                      <VStack className="flex-1">
                        <Text className="text-typography-500" size="xs">
                          ID da Turma
                        </Text>
                        <Text className="text-typography-900" size="sm">
                          {schoolClass.id}
                        </Text>
                      </VStack>
                    </HStack>
                  </VStack>

                  <HStack className="gap-2 pt-2">
                    <Button
                      className="flex-1 rounded-2xl"
                      onPress={() => setIsEditOpen(true)}
                    >
                      <ButtonText>Editar turma</ButtonText>
                    </Button>

                    <Button
                      className="rounded-2xl flex-1"
                      variant="outline"
                      action="negative"
                      onPress={() => setIsDeleteOpen(true)}
                    >
                      <ButtonText>Excluir turma</ButtonText>
                    </Button>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          </ScrollView>
        </Box>
      </SafeAreaView>

      <EditClassActionsheet
        schoolClass={isEditOpen ? schoolClass : null}
        isSubmitting={updateClassMutation.isPending}
        errorMessage={
          updateClassMutation.error
            ? getClassErrorMessage(updateClassMutation.error)
            : null
        }
        onClose={() => {
          updateClassMutation.reset();
          setIsEditOpen(false);
        }}
        onSubmit={handleEdit}
      />

      <DeleteClassAlertDialog
        schoolClass={isDeleteOpen ? schoolClass : null}
        isDeleting={deleteClassMutation.isPending}
        errorMessage={
          deleteClassMutation.error
            ? getClassErrorMessage(deleteClassMutation.error)
            : null
        }
        onClose={() => {
          deleteClassMutation.reset();
          setIsDeleteOpen(false);
        }}
        onConfirm={handleDelete}
      />
    </>
  );
}
