export const queryKeys = {
  health: ["health"] as const,
  users: {
    all: ["users"] as const,
    list: (filters?: Record<string, unknown>) => ["users", "list", filters ?? {}] as const,
    detail: (id: string) => ["users", "detail", id] as const,
  },
}
