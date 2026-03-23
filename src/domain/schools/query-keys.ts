export const schoolQueryKeys = {
  all: ["schools"] as const,
  lists: () => [...schoolQueryKeys.all, "list"] as const,
  list: () => [...schoolQueryKeys.lists()] as const,
  details: () => [...schoolQueryKeys.all, "detail"] as const,
  detail: (schoolId: string) => [...schoolQueryKeys.details(), schoolId] as const,
};
