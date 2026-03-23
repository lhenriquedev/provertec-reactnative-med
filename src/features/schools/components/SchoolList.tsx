import { FlatList } from "react-native";

import { SchoolCard } from "@/src/features/schools/components/SchoolCard";
import type { School } from "@/src/features/schools/types/school.types";

type SchoolListProps = {
  schools: School[];
  onOpenDetails: (school: School) => void;
  onEdit: (school: School) => void;
  onDelete: (school: School) => void;
};

export function SchoolList({
  schools,
  onOpenDetails,
  onEdit,
  onDelete,
}: SchoolListProps) {
  return (
    <FlatList
      data={schools}
      keyExtractor={(school) => school.id}
      contentContainerStyle={{ gap: 14 }}
      renderItem={({ item }) => (
        <SchoolCard
          school={item}
          onOpenDetails={onOpenDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}
