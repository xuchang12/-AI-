export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
  logs: string[];
}

export function apiSuccess<T>(data: T, logs: string[] = []): ApiResponse<T> {
  return {
    success: true,
    data,
    error: null,
    logs,
  };
}

export function apiError(error: string, logs: string[] = []): ApiResponse<never> {
  return {
    success: false,
    data: null,
    error,
    logs,
  };
}
