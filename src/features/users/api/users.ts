import type { ApiResponse } from "@/lib/api/types"
import { nextApiFetch } from "@/lib/api/client"
import type { User } from "@/features/users/types"

export async function getUsers() {
  const response = await nextApiFetch<ApiResponse<User[]>>("/api/users")
  return response.data
}
