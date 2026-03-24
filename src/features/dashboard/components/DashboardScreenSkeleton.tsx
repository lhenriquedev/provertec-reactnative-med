import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Skeleton } from "@/src/components/ui/skeleton";
import { VStack } from "@/src/components/ui/vstack";

export function DashboardScreenSkeleton() {
  return (
    <SafeAreaView className="flex-1 bg-background-0">
      <VStack className="flex-1 gap-4 bg-background-0 px-4 py-4" testID="dashboard-screen-skeleton">
        <Box className="rounded-3xl border border-outline-200 bg-background-50 p-6">
          <VStack className="gap-4">
            <Skeleton className="h-7 w-48 rounded-full" />
            <VStack className="gap-2">
              <Skeleton className="h-10 w-52 rounded-md" />
              <Skeleton className="h-4 w-full rounded-sm" />
              <Skeleton className="h-4 w-5/6 rounded-sm" />
            </VStack>
            <HStack className="gap-3">
              <Skeleton className="h-12 flex-1 rounded-xl" />
              <Skeleton className="h-12 flex-1 rounded-xl" />
            </HStack>
          </VStack>
        </Box>

        <VStack className="gap-3">
          <Skeleton className="h-5 w-36 rounded-sm" />
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </VStack>

        <VStack className="gap-3">
          <Skeleton className="h-5 w-32 rounded-sm" />
          <HStack className="flex-wrap gap-3">
            <Skeleton className="h-28 w-[48%] rounded-2xl" />
            <Skeleton className="h-28 w-[48%] rounded-2xl" />
            <Skeleton className="h-28 w-[48%] rounded-2xl" />
            <Skeleton className="h-28 w-[48%] rounded-2xl" />
          </HStack>
        </VStack>
      </VStack>
    </SafeAreaView>
  );
}
