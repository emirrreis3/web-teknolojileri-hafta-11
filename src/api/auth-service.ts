import client from "./client";
import type { User } from "../types/campus-event";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export async function register(payload: RegisterPayload): Promise<User> {
  const response = await client.post<User>("/auth/register", payload);
  return response.data;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const response = await client.post<LoginResponse>("/auth/login", payload);
  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await client.get<User>("/auth/me");
  return response.data;
}
