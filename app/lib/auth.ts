// lib/auth.ts
import { apiFetch } from "./api";
import { AuthResponse } from "../types/user";

export async function login(email: string, password: string) {
  const data = await apiFetch<AuthResponse>("/api/user/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  localStorage.setItem("token", data.token);
  return data.user;
}

export async function register(
  username: string,
  email: string,
  password: string
) {
  const data = await apiFetch<AuthResponse>("/api/user/register", {
    method: "POST",
    body: JSON.stringify({ username, email, password }),
  });

  localStorage.setItem("token", data.token);
  return data.user;
}

export function logout() {
  localStorage.removeItem("token");
}
