
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

interface ApiError {
  message: string;
}

export async function api<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = data as ApiError;
    throw new Error(error.message || "Erro na comunicação com o servidor.");
  }

  return data as T;
}
