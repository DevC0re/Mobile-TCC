
import axios from "axios";
import { getAuthToken } from "../services/tokenStorage";

const API_URL =
  process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, "") ||
  "https://medupp-dbbwg6bqcqbya7db.southafricanorth-01.azurewebsites.net";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Adiciona o token JWT nas requisições protegidas
api.interceptors.request.use(async (config) => {
  const path = String(config.url ?? "");

  // Endpoints públicos não precisam de token
  if (
      path === "/login" ||
      (path === "/usuario" && config.method === "post") ||
      path.startsWith("/api/auth/")
  ) {
    return config;
  }

  const token = await getAuthToken();

  if (token) {
    config.headers.set(
        "Authorization",
        `Bearer ${token}`
    );
  }

  return config;
});
