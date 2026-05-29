export type ApiResponse<T> = {
  success: boolean
  message: string
  data: T
  meta?: unknown
}

export type ApiErrorResponse = {
  success?: boolean
  message?: string
  details?: unknown
}

export type QueryParams = Record<string, string | number | boolean | null | undefined>
