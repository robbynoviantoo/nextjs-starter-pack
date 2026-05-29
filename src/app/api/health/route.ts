import { NextResponse } from "next/server"
import { successResponse } from "@/lib/api/response"

export function GET() {
  return NextResponse.json(
    successResponse({
      status: "ok",
      timestamp: new Date().toISOString(),
      service: "nextjs-starter-pack",
    })
  )
}
