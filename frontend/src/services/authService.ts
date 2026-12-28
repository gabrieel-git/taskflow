
import { api } from "./api";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
}

interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

interface MeResponse {
  status: string;
  data: User;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export async function register(data: RegisterData) {
  return api<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function login(data: LoginData) {
  return api<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getMe(token: string) {
  return api<MeResponse>("/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
