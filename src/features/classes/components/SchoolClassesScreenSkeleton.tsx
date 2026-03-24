import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Skeleton } from "@/src/components/ui/skeleton";
import { VStack } from "@/src/components/ui/vstack";

export function SchoolClassesScreenSkeleton() {
  return (
    <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
      <Box className="flex-1 bg-background-0" testID="school-classes-screen-skeleton">
        <Box className="border-b border-outline-200 bg-background-0 px-5 py-4">
          <HStack className="items-center gap-3">
            <Skeleton className="size-10 rounded-full" variant="circular" />
            <Skeleton className="h-7 flex-1 rounded-sm" />
          </HStack>
        </Box>

        <VStack className="flex-1 gap-4 px-4 pb-4 pt-3">
          <Skeleton className="h-12 w-full rounded-xl" />
          <HStack className="gap-2">
            <Skeleton className="h-9 w-20 rounded-full" />
            <Skeleton className="h-9 w-20 rounded-full" />
            <Skeleton className="h-9 w-20 rounded-full" />
            <Skeleton className="h-9 w-20 rounded-full" />
          </HStack>

          <VStack className="gap-3">
            <Skeleton className="h-28 w-full rounded-2xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />
          </VStack>
        </VStack>

        <HStack className="absolute bottom-4 right-6">
          <Skeleton className="size-14 rounded-full" variant="circular" />
        </HStack>
      </Box>
    </SafeAreaView>
  );
}
