
import axios from "axios";
import { getAuthToken } from "../services/tokenStorage";

const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://medupp-dbbwg6bqcqbya7db.southafricanorth-01.azurewebsites.net").replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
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

// Identifica possíveis erros na comunicação
api.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error("Erro na API:", {
        url: error.config?.url,
        baseURL: error.config?.baseURL,
        status: error.response?.status,
        message: error.message,
        code: error.code,
      });

      return Promise.reject(error);
    }
);
