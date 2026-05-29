import { NextResponse } from "next/server"
import { mockUsers } from "@/features/users/data/mock-users"
import { successResponse } from "@/lib/api/response"

export function GET() {
  return NextResponse.json(successResponse(mockUsers, "Users fetched"))
}
