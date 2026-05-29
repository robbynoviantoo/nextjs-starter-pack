import { appConfig } from "@/lib/config"
import type { ApiErrorResponse, QueryParams } from "@/lib/api/types"

type ApiFetchOptions = Omit<RequestInit, "body"> & {
  baseUrl?: string
  body?: BodyInit | object | null
  query?: QueryParams
  token?: string
}

export class ApiError extends Error {
  status: number
  details?: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.details = details
  }
}

function buildUrl(path: string, baseUrl: string, query?: QueryParams) {
  const isAbsolute = /^https?:\/\//i.test(path)
  const url = new URL(
    isAbsolute ? path : `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`,
    baseUrl || appConfig.url
  )

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value))
      }
    })
  }

  return isAbsolute || baseUrl ? url.toString() : `${url.pathname}${url.search}`
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { baseUrl = appConfig.apiBaseUrl, body, headers, query, token, ...init } = options
  const hasJsonBody = body && typeof body === "object" && !(body instanceof FormData)

  const response = await fetch(buildUrl(path, baseUrl, query), {
    ...init,
    body: hasJsonBody ? JSON.stringify(body) : body,
    headers: {
      Accept: "application/json",
      ...(hasJsonBody ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  })

  if (response.status === 204) {
    return undefined as T
  }

  const contentType = response.headers.get("content-type") ?? ""
  const payload = contentType.includes("application/json")
    ? ((await response.json()) as ApiErrorResponse)
    : undefined

  if (!response.ok) {
    throw new ApiError(payload?.message ?? "Request gagal", response.status, payload?.details)
  }

  return payload as T
}

export function nextApiFetch<T>(path: string, options: ApiFetchOptions = {}) {
  return apiFetch<T>(path, {
    ...options,
    baseUrl: "",
  })
}
