import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { MaterialCommunityIcons as IconType } from "@expo/vector-icons";

import { Box } from "@/src/components/ui/box";
import { Heading } from "@/src/components/ui/heading";
import { HStack } from "@/src/components/ui/hstack";
import { Text } from "@/src/components/ui/text";
import { VStack } from "@/src/components/ui/vstack";

interface DashboardPriorityCardProps {
  icon: React.ComponentProps<typeof IconType>["name"];
  iconColor: string;
  iconBgColor: string;
  label: string;
  title: string;
  subtitle: string;
}

export function DashboardPriorityCard({
  icon,
  iconColor,
  iconBgColor,
  label,
  title,
  subtitle,
}: DashboardPriorityCardProps) {
  return (
    <Box className="rounded-2xl border border-outline-200 bg-background-50 p-4">
      <HStack className="items-start gap-3">
        <Box
          className="size-12 items-center justify-center rounded-xl"
          style={{ backgroundColor: iconBgColor }}
        >
          <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
        </Box>
        <VStack className="flex-1 gap-1">
          <Text className="text-xs text-typography-600">{label}</Text>
          <Heading size="md" className="text-typography-950">
            {title}
          </Heading>
          <Text className="text-sm text-typography-700">{subtitle}</Text>
        </VStack>
      </HStack>
    </Box>
  );
}
