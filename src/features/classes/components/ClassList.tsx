import { FlatList } from "react-native";

import { ClassCard } from "@/src/features/classes/components/ClassCard";
import type { SchoolClass } from "@/src/features/classes/types/class.types";

type ClassListProps = {
  classes: SchoolClass[];
  onEdit: (schoolClass: SchoolClass) => void;
  onDelete: (schoolClass: SchoolClass) => void;
};

export function ClassList({ classes, onEdit, onDelete }: ClassListProps) {
  return (
    <FlatList
      data={classes}
      keyExtractor={(schoolClass) => schoolClass.id}
      contentContainerStyle={{ gap: 14 }}
      renderItem={({ item }) => (
        <ClassCard
          schoolClass={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}
