import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Skeleton } from "@/src/components/ui/skeleton";
import { VStack } from "@/src/components/ui/vstack";

export function SchoolClassesPreviewSkeleton() {
  return (
    <VStack className="gap-3" testID="school-classes-preview-skeleton">
      <Box className="rounded-2xl border border-outline-200 bg-background-50 px-4 py-4">
        <HStack className="items-center gap-3">
          <Skeleton className="size-14 rounded-2xl" />
          <VStack className="flex-1 gap-2">
            <Skeleton className="h-5 w-1/2 rounded-sm" />
            <Skeleton className="h-4 w-1/3 rounded-sm" />
            <Skeleton className="h-4 w-2/5 rounded-sm" />
          </VStack>
        </HStack>
      </Box>
      <Box className="rounded-2xl border border-outline-200 bg-background-50 px-4 py-4">
        <HStack className="items-center gap-3">
          <Skeleton className="size-14 rounded-2xl" />
          <VStack className="flex-1 gap-2">
            <Skeleton className="h-5 w-2/3 rounded-sm" />
            <Skeleton className="h-4 w-1/3 rounded-sm" />
            <Skeleton className="h-4 w-2/5 rounded-sm" />
          </VStack>
        </HStack>
      </Box>
    </VStack>
  );
}
