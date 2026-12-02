import { api } from "./apiClient";

export interface LoginResponse {
  token: string;
  expiresAt: string;
  username: string;
}

export interface MeResponse {
  username: string;
}

export const login = (username: string, password: string) =>
  api.post<LoginResponse>("/api/auth/login", { username, password }, { auth: false });

export const fetchMe = () => api.get<MeResponse>("/api/auth/me");
