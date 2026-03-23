import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { Button, ButtonText } from "@/src/components/ui/button";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { CreateClassActionsheet } from "@/src/features/classes/components/CreateClassActionsheet";
import { DeleteClassAlertDialog } from "@/src/features/classes/components/DeleteClassAlertDialog";
import { EditClassActionsheet } from "@/src/features/classes/components/EditClassActionsheet";
import { ClassList } from "@/src/features/classes/components/ClassList";
import { useClasses } from "@/src/features/classes/hooks/useClasses";
import type {
  SchoolClass,
  SchoolClassInput,
  SchoolClassUpdateInput,
} from "@/src/features/classes/types/class.types";
import { useSchoolDetails } from "@/src/features/schools/hooks/useSchools";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";

import { Heading } from "@/src/components/ui/heading";
import { getClassErrorMessage } from "@/src/features/classes/utils/getClassErrorMessage";
import { useClassesUIStore } from "@/src/stores/classes-ui";

const ALL_SHIFTS = ["Manhã", "Tarde", "Noite"];
const ALL_SHIFT_LABEL = "Todos";

type ClassesContentProps = {
  classes: SchoolClass[];
  hasFilters: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  onCreate: () => void;
  onClearFilters: () => void;
  onEdit: (schoolClass: SchoolClass) => void;
  onDelete: (schoolClass: SchoolClass) => void;
};

function ClassesContent({
  classes,
  hasFilters,
  isError,
  errorMessage,
  onRetry,
  onCreate,
  onClearFilters,
  onEdit,
  onDelete,
}: ClassesContentProps) {
  if (isError) {
    return (
      <EmptyState
        title="Erro ao carregar turmas"
        description={
          errorMessage ?? "Não foi possível carregar as turmas no momento."
        }
        actionLabel="Tentar novamente"
        onAction={onRetry}
      />
    );
  }

  if (classes.length === 0) {
    if (hasFilters) {
      return (
        <Box className="rounded-2xl border border-dashed border-outline-300 bg-background-50 px-6 py-10">
          <VStack className="items-center gap-4">
            <Box className="size-20 items-center justify-center rounded-full bg-background-100">
              <MaterialCommunityIcons
                name="school-outline"
                size={34}
                color="rgb(148 163 184)"
              />
            </Box>

            <VStack className="items-center gap-1">
              <Text bold className="text-center text-typography-950" size="lg">
                Nenhuma turma encontrada
              </Text>
              <Text className="text-center text-typography-600" size="sm">
                Ajuste os termos da busca para encontrar outra turma.
              </Text>
            </VStack>

            <Button
              variant="outline"
              action="secondary"
              onPress={onClearFilters}
            >
              <ButtonText>Limpar busca</ButtonText>
            </Button>
          </VStack>
        </Box>
      );
    }

    return (
      <EmptyState
        title="Nenhuma turma cadastrada"
        description="Crie a primeira turma para começar a gerenciar as classes desta escola."
        actionLabel="Cadastrar turma"
        onAction={onCreate}
      />
    );
  }

  return (
    <ClassList
      classes={classes}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}

export function SchoolClassesScreen() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const schoolId = typeof params.id === "string" ? params.id : "";
  
  const schoolQuery = useSchoolDetails(schoolId);
  const {
    classesQuery,
    createClassMutation,
    updateClassMutation,
    deleteClassMutation,
  } = useClasses({ schoolId });
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<SchoolClass | null>(null);
  const [deletingClass, setDeletingClass] = useState<SchoolClass | null>(null);
  const { searchTerm, activeShift, setSearchTerm, setActiveShift, resetFilters } = useClassesUIStore();

  const classes = useMemo(() => classesQuery.data ?? [], [classesQuery.data]);
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  
  const filteredClasses = useMemo(() => {
    return classes.filter((schoolClass) => {
      const matchesSearch =
        !normalizedSearchTerm ||
        schoolClass.name.toLowerCase().includes(normalizedSearchTerm);
      const matchesShift =
        activeShift === ALL_SHIFT_LABEL || schoolClass.shift === activeShift;
      return matchesSearch && matchesShift;
    });
  }, [normalizedSearchTerm, activeShift, classes]);

  const hasActiveFilters =
    normalizedSearchTerm.length > 0 || activeShift !== ALL_SHIFT_LABEL;

  const closeCreate = () => {
    createClassMutation.reset();
    setIsCreateOpen(false);
  };

  const closeEdit = () => {
    updateClassMutation.reset();
    setEditingClass(null);
  };

  const closeDelete = () => {
    deleteClassMutation.reset();
    setDeletingClass(null);
  };

  const handleCreate = async (values: SchoolClassInput) => {
    await createClassMutation.mutateAsync(values);
    closeCreate();
  };

  const handleEdit = async (values: SchoolClassUpdateInput) => {
    if (!editingClass) return;
    await updateClassMutation.mutateAsync({
      classId: editingClass.id,
      classInput: values,
    });
    closeEdit();
  };

  const handleDelete = async () => {
    if (!deletingClass) return;
    await deleteClassMutation.mutateAsync(deletingClass.id);
    closeDelete();
  };

  if (schoolQuery.isLoading || classesQuery.isLoading) {
    return <LoadingSpinner label="Carregando turmas" />;
  }

  const school = schoolQuery.data;

  return (
    <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
      <Box className="flex-1 bg-background-0">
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
              {school?.name ?? "Escola"}
            </Heading>
          </HStack>
        </Box>

        <VStack className="flex-1 gap-4 px-4 pb-4 pt-3">
          <VStack className="gap-3">
            <HStack className="h-12 items-center rounded-xl border border-outline-200 bg-background-50 px-3">
              <MaterialCommunityIcons
                name="magnify"
                size={20}
                color="rgb(148 163 184)"
              />
              <TextInput
                value={searchTerm}
                onChangeText={setSearchTerm}
                placeholder="Buscar por nome da turma..."
                placeholderTextColor="rgb(148 163 184)"
                className="flex-1 px-2 text-sm text-typography-900"
                autoCorrect={false}
                autoCapitalize="none"
              />
            </HStack>

            <HStack className="gap-2">
              {[ALL_SHIFT_LABEL, ...ALL_SHIFTS].map((shift) => (
                <Pressable
                  key={shift}
                  onPress={() => setActiveShift(shift)}
                  className={`rounded-full px-4 py-2 ${
                    activeShift === shift
                      ? "bg-tertiary-700"
                      : "bg-background-100 border border-outline-200"
                  }`}
                >
                  <Text
                    size="sm"
                    className={
                      activeShift === shift
                        ? "text-white"
                        : "text-typography-600"
                    }
                  >
                    {shift}
                  </Text>
                </Pressable>
              ))}
            </HStack>
          </VStack>

          <Box className="flex-1">
            <ClassesContent
              classes={filteredClasses}
              hasFilters={hasActiveFilters}
              isError={classesQuery.isError}
              errorMessage={
                classesQuery.error
                  ? getClassErrorMessage(classesQuery.error)
                  : undefined
              }
              onRetry={() => {
                void classesQuery.refetch();
              }}
              onCreate={() => setIsCreateOpen(true)}
              onClearFilters={() => {
                resetFilters();
              }}
              onEdit={setEditingClass}
              onDelete={setDeletingClass}
            />
          </Box>
        </VStack>
      </Box>

      <Pressable
        className="absolute bottom-4 right-6 size-14 items-center justify-center rounded-full bg-tertiary-700"
        style={{
          elevation: 8,
          shadowColor: "#1d0d46",
          shadowOpacity: 0.25,
          shadowRadius: 12,
        }}
        onPress={() => setIsCreateOpen(true)}
      >
        <MaterialCommunityIcons name="plus" size={30} color="white" />
      </Pressable>

      <CreateClassActionsheet
        schoolId={schoolId}
        isOpen={isCreateOpen}
        isSubmitting={createClassMutation.isPending}
        errorMessage={
          createClassMutation.error
            ? getClassErrorMessage(createClassMutation.error)
            : null
        }
        onClose={closeCreate}
        onSubmit={handleCreate}
      />

      <EditClassActionsheet
        schoolClass={editingClass}
        isSubmitting={updateClassMutation.isPending}
        errorMessage={
          updateClassMutation.error
            ? getClassErrorMessage(updateClassMutation.error)
            : null
        }
        onClose={closeEdit}
        onSubmit={handleEdit}
      />

      <DeleteClassAlertDialog
        schoolClass={deletingClass}
        isDeleting={deleteClassMutation.isPending}
        errorMessage={
          deleteClassMutation.error
            ? getClassErrorMessage(deleteClassMutation.error)
            : null
        }
        onClose={closeDelete}
        onConfirm={handleDelete}
      />
    </SafeAreaView>
  );
}
