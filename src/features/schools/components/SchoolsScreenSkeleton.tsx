import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Skeleton } from "@/src/components/ui/skeleton";
import { VStack } from "@/src/components/ui/vstack";

export function SchoolsScreenSkeleton() {
  return (
    <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
      <Box className="flex-1 bg-background-0" testID="schools-screen-skeleton">
        <Box className="border-b border-outline-200 bg-background-0 px-5 py-4">
          <Skeleton className="h-7 w-28 rounded-sm" />
        </Box>

        <VStack className="flex-1 gap-4 px-4 pb-4 pt-3">
          <Skeleton className="h-12 w-full rounded-xl" />

          <VStack className="gap-3">
            <Skeleton className="h-36 w-full rounded-2xl" />
            <Skeleton className="h-36 w-full rounded-2xl" />
            <Skeleton className="h-36 w-full rounded-2xl" />
          </VStack>
        </VStack>

        <HStack className="absolute bottom-4 right-6">
          <Skeleton className="size-14 rounded-full" variant="circular" />
        </HStack>
      </Box>
    </SafeAreaView>
  );
}
