import { api } from "../api/api";
import type { CadastroUsuarioDTO, PerfilUsuarioDTO } from "../types/apiTypes";
import { getUsuarioIdFromJwt } from "./jwtUsuario";
import { clearAuthToken, getAuthToken, getUsuarioId, setAuthSession } from "./tokenStorage";

export async function criarUsuario(user: CadastroUsuarioDTO): Promise<string> {
  const { data } = await api.post<string>("/usuario", user);
  return data;
}

export async function confirmarEmail(email: string, codigo: string): Promise<string> {
  const { data } = await api.post<string>("/api/auth/confirmar", { email, codigo });
  return data;
}

export async function reenviarCodigo(email: string): Promise<string> {
  const { data } = await api.post<string>("/api/auth/reenviar", { email });
  return data;
}

function formatarPerfil(data: PerfilUsuarioDTO): PerfilUsuarioDTO {
  // A entidade original do back-end devolve `roles`, não `role`.
  return { ...data, role: data.roles ?? data.role ?? "USER" };
}

export async function login(email: string, senha: string): Promise<PerfilUsuarioDTO> {
  const { data } = await api.post<string>("/login", { email, senha });
  return loginWithToken(data);
  console.log(data)
}
export async function loginWithToken(data: string): Promise<PerfilUsuarioDTO> {
  // O controller responde com o token diretamente como texto.
  if (typeof data !== "string" || !data.trim()) throw new Error("Token inválido recebido da API.");
  const token = data.trim();
  const id = getUsuarioIdFromJwt(token);
  await setAuthSession(token, id);
  try {
    return await buscarMeuPerfil();
  } catch (error) {
    await clearAuthToken();
    throw error;
  }
}

export async function buscarMeuPerfil(): Promise<PerfilUsuarioDTO> {
  let id = await getUsuarioId();
  if (!id) {
    // Compatível com tokens gravados por versões anteriores do aplicativo.
    const token = await getAuthToken();
    if (!token) throw new Error("Faça login para visualizar o perfil.");
    id = getUsuarioIdFromJwt(token);
    await setAuthSession(token, id);
  }
  const { data } = await api.get<PerfilUsuarioDTO>(`/usuario/${id}`);
  return formatarPerfil(data);
}

export async function atualizarMeuPerfil(name: string, password: string): Promise<PerfilUsuarioDTO> {
  const { data } = await api.patch<PerfilUsuarioDTO>("/usuario/me/nome", {name});
  return formatarPerfil(data);
}

export const sairDaConta = clearAuthToken;
