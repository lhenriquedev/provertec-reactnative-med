import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, TextInput } from "react-native";

import { Box } from "@/src/components/ui/box";
import { Button, ButtonText } from "@/src/components/ui/button";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";
import { CreateSchoolActionsheet } from "@/src/features/schools/components/CreateSchoolActionsheet";
import { DeleteSchoolAlertDialog } from "@/src/features/schools/components/DeleteSchoolAlertDialog";
import { EditSchoolActionsheet } from "@/src/features/schools/components/EditSchoolActionsheet";
import { SchoolList } from "@/src/features/schools/components/SchoolList";
import { useSchools } from "@/src/features/schools/hooks/useSchools";
import type {
  School,
  SchoolInput,
} from "@/src/features/schools/types/school.types";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { LoadingSpinner } from "@/src/shared/components/LoadingSpinner";

import { Heading } from "@/src/components/ui/heading";
import { getSchoolErrorMessage } from "@/src/features/schools/utils/getSchoolErrorMessage";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSchoolsUIStore } from "@/src/stores/schools-ui";

type SchoolsContentProps = {
  schools: School[];
  hasFilters: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  onCreate: () => void;
  onClearFilters: () => void;
  onOpenDetails: (school: School) => void;
  onEdit: (school: School) => void;
  onDelete: (school: School) => void;
};

function SchoolsContent({
  schools,
  hasFilters,
  isError,
  errorMessage,
  onRetry,
  onCreate,
  onClearFilters,
  onOpenDetails,
  onEdit,
  onDelete,
}: SchoolsContentProps) {
  if (isError) {
    return (
      <EmptyState
        title="Erro ao carregar escolas"
        description={
          errorMessage ?? "Não foi possível carregar as escolas no momento."
        }
        actionLabel="Tentar novamente"
        onAction={onRetry}
      />
    );
  }

  if (schools.length === 0) {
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
                Nenhuma escola encontrada
              </Text>
              <Text className="text-center text-typography-600" size="sm">
                Ajuste os termos da busca para encontrar outra unidade.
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
        title="Nenhuma escola cadastrada"
        description="Crie a primeira escola para começar a gerenciar as unidades escolares."
        actionLabel="Cadastrar escola"
        onAction={onCreate}
      />
    );
  }

  return (
    <SchoolList
      schools={schools}
      onOpenDetails={onOpenDetails}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}

export function SchoolsScreen() {
  const {
    schoolsQuery,
    createSchoolMutation,
    updateSchoolMutation,
    deleteSchoolMutation,
  } = useSchools();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [deletingSchool, setDeletingSchool] = useState<School | null>(null);
  const { searchTerm, setSearchTerm, reset } = useSchoolsUIStore();

  const schools = useMemo(() => schoolsQuery.data ?? [], [schoolsQuery.data]);
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredSchools = useMemo(() => {
    if (!normalizedSearchTerm) {
      return schools;
    }

    return schools.filter((school) => {
      const normalizedName = school.name.toLowerCase();
      const normalizedAddress = school.address.toLowerCase();

      return (
        normalizedName.includes(normalizedSearchTerm) ||
        normalizedAddress.includes(normalizedSearchTerm)
      );
    });
  }, [normalizedSearchTerm, schools]);

  const closeCreate = () => {
    createSchoolMutation.reset();
    setIsCreateOpen(false);
  };

  const closeEdit = () => {
    updateSchoolMutation.reset();
    setEditingSchool(null);
  };

  const closeDelete = () => {
    deleteSchoolMutation.reset();
    setDeletingSchool(null);
  };

  const handleCreate = async (values: SchoolInput) => {
    await createSchoolMutation.mutateAsync(values);
    closeCreate();
  };

  const handleEdit = async (values: SchoolInput) => {
    if (!editingSchool) return;
    await updateSchoolMutation.mutateAsync({
      schoolId: editingSchool.id,
      schoolInput: values,
    });
    closeEdit();
  };

  const handleDelete = async () => {
    if (!deletingSchool) return;
    await deleteSchoolMutation.mutateAsync(deletingSchool.id);
    closeDelete();
  };

  const openDetails = (school: School) => {
    router.push(`/schools/${school.id}` as never);
  };

  if (schoolsQuery.isLoading) {
    return <LoadingSpinner label="Carregando escolas" />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
      <Box className="flex-1 bg-background-0">
        <Box className="border-b border-outline-300 bg-background-0 px-5 py-4">
          <HStack className="items-center gap-3">
            <Heading className="flex-1" size="md">
              Escolas
            </Heading>
          </HStack>
        </Box>

        <VStack className="flex-1 gap-4 px-4 pb-4 pt-3">
          <HStack className="h-12 items-center rounded-xl border border-outline-200 bg-background-50 px-3">
            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color="rgb(148 163 184)"
            />
            <TextInput
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholder="Buscar por nome ou endereço..."
              placeholderTextColor="rgb(148 163 184)"
              className="flex-1 px-2 text-sm text-typography-900"
              autoCorrect={false}
              autoCapitalize="none"
            />
          </HStack>

          <Box className="flex-1">
            <SchoolsContent
              schools={filteredSchools}
              hasFilters={normalizedSearchTerm.length > 0}
              isError={schoolsQuery.isError}
              errorMessage={
                schoolsQuery.error
                  ? getSchoolErrorMessage(schoolsQuery.error)
                  : undefined
              }
              onRetry={() => {
                void schoolsQuery.refetch();
              }}
              onCreate={() => setIsCreateOpen(true)}
              onClearFilters={() => reset()}
              onOpenDetails={openDetails}
              onEdit={setEditingSchool}
              onDelete={setDeletingSchool}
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

      <CreateSchoolActionsheet
        isOpen={isCreateOpen}
        isSubmitting={createSchoolMutation.isPending}
        errorMessage={
          createSchoolMutation.error
            ? getSchoolErrorMessage(createSchoolMutation.error)
            : null
        }
        onClose={closeCreate}
        onSubmit={handleCreate}
      />

      <EditSchoolActionsheet
        school={editingSchool}
        isSubmitting={updateSchoolMutation.isPending}
        errorMessage={
          updateSchoolMutation.error
            ? getSchoolErrorMessage(updateSchoolMutation.error)
            : null
        }
        onClose={closeEdit}
        onSubmit={handleEdit}
      />

      <DeleteSchoolAlertDialog
        school={deletingSchool}
        isDeleting={deleteSchoolMutation.isPending}
        errorMessage={
          deleteSchoolMutation.error
            ? getSchoolErrorMessage(deleteSchoolMutation.error)
            : null
        }
        onClose={closeDelete}
        onConfirm={handleDelete}
      />
    </SafeAreaView>
  );
}
