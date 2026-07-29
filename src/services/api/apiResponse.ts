export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function parseApiResponse<T>(
  response: Response,
): Promise<ApiResponse<T>> {
  try {
    return (await response.json()) as ApiResponse<T>;
  } catch {
    throw new Error(`Server returned invalid JSON (${response.status})`);
  }
}
