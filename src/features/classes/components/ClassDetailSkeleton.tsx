import { SafeAreaView } from "react-native-safe-area-context";

import { Box } from "@/src/components/ui/box";
import { HStack } from "@/src/components/ui/hstack";
import { Skeleton } from "@/src/components/ui/skeleton";
import { VStack } from "@/src/components/ui/vstack";

export function ClassDetailSkeleton() {
  return (
    <SafeAreaView className="flex-1 bg-background-0" edges={["top"]}>
      <VStack className="flex-1 gap-5 bg-background-0 px-5 pt-4" testID="class-detail-skeleton">
        <HStack className="items-center gap-3">
          <Skeleton className="size-10 rounded-full" variant="circular" />
          <Skeleton className="h-7 flex-1 rounded-sm" />
        </HStack>

        <Box className="rounded-3xl border border-outline-200 bg-background-50 px-5 py-5">
          <VStack className="gap-5">
            <HStack className="gap-4">
              <Skeleton className="size-24 rounded-2xl" />
              <VStack className="flex-1 gap-3">
                <Skeleton className="h-8 w-2/3 rounded-sm" />
                <Skeleton className="h-4 w-1/2 rounded-sm" />
                <HStack className="gap-2">
                  <Skeleton className="h-7 w-24 rounded-full" />
                  <Skeleton className="h-7 w-24 rounded-full" />
                </HStack>
              </VStack>
            </HStack>

            <VStack className="gap-3">
              <Skeleton className="h-14 w-full rounded-2xl" />
              <Skeleton className="h-14 w-full rounded-2xl" />
              <Skeleton className="h-14 w-full rounded-2xl" />
              <Skeleton className="h-14 w-full rounded-2xl" />
            </VStack>

            <HStack className="gap-2 pt-2">
              <Skeleton className="h-12 flex-1 rounded-2xl" />
              <Skeleton className="h-12 flex-1 rounded-2xl" />
            </HStack>
          </VStack>
        </Box>
      </VStack>
    </SafeAreaView>
  );
}
