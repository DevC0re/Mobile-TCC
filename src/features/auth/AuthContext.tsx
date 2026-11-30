import React, { createContext, useContext, useEffect, useState } from "react";
import type { PerfilUsuarioDTO } from "../../types/apiTypes";
import { buscarMeuPerfil, login, sairDaConta, atualizarMeuPerfil } from "../../services/usuarioService";
import { getAuthToken } from "../../services/tokenStorage";
import { uploadImage } from "../../services/medupService";
import { api } from "../../api/api";
import { loginWithToken } from "../../services/usuarioService";

type AuthContextValue = {
  user: PerfilUsuarioDTO | null;
  photoUri: string | null;
  initializing: boolean;
  signIn: (email: string, senha: string) => Promise<void>;
  signInGoogle: (idToken: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateName: (name: string, password: string) => Promise<void>;
  changeProfilePhoto: (uri: string, mimeType?: string | null, fileSize?: number) => Promise<void>;
  removeProfilePhoto: () => Promise<void>;
};
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PerfilUsuarioDTO | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (await getAuthToken()) {
          const profile = await buscarMeuPerfil();
          const storedPhoto = profile.photo ?? null;
          if (mounted) {
            setUser(profile);
            setPhotoUri(storedPhoto);
          }
        }
      } catch {
        // Falha de rede transitória não apaga o JWT nem a imagem persistida.
      } finally {
        if (mounted) setInitializing(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const signIn = async (email: string, senha: string) => {
    const profile = await login(email, senha);
    setPhotoUri(profile.photo ?? null);
    setUser(profile);
  };
  const signOut = async () => {
    await sairDaConta();
    setUser(null);
    setPhotoUri(null);
  };
  const updateName = async (name: string, password: string) => {
    setUser(await atualizarMeuPerfil(name, password));
  };
  const changeProfilePhoto = async (uri: string, mimeType?: string | null, fileSize?: number) => {
    if (!user) throw new Error("Entre na sua conta para alterar a foto.");
    if (fileSize && fileSize > 5*1024*1024) throw new Error("Escolha uma foto de até 5 MB.");
    const {data} = await uploadImage("/usuario/me/foto", uri, mimeType, "put");
    setPhotoUri(data.photo ?? null);
    setUser(current => current ? {...current,photo:data.photo} : current);
  };
  const removeProfilePhoto = async () => {
    if (!user) return;
    await api.delete("/usuario/me/foto");
    setPhotoUri(null);
    setUser(current => current ? {...current,photo:null} : current);
  };
  const signInGoogle = async (idToken:string) => {
    const {data} = await api.post<string>("/api/auth/google",{idToken});
    const profile=await loginWithToken(data); setUser(profile); setPhotoUri(profile.photo ?? null);
  };
  return (
    <AuthContext.Provider value={{
      user, photoUri, initializing, signIn, signInGoogle, signOut, updateName,
      changeProfilePhoto, removeProfilePhoto,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser utilizado dentro de AuthProvider");
  return context;
}
