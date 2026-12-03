import React, { createContext, useContext, useEffect, useState, useRef } from "react";
import { Alert } from "react-native";
import { useAuth } from "../auth/AuthContext";
import { api } from "../../api/api";
import { getApiErrorMessage } from "../../services/apiError";
import { listPlans, listReviews, preferences, type Insurance, type Preferences } from "../../services/medupService";
import type { HospitalReview } from "./data";
interface Value {
  role: "ADMIN" | "USER";
  favorites: string[];
  insurances: string[];
  plans: Insurance[];
  reviews: HospitalReview[];
  loadingPreferences: boolean;
  loadingPlans: boolean;
  loadingReviews: boolean;
  toggleFavorite: (id: string) => Promise<void>;
  addInsurance: (id: string) => Promise<void>;
  removeInsurance: (id: string) => Promise<void>;
  removeReview: (id: string) => Promise<boolean>;
  refreshReviews: () => Promise<void>;
}

type Resource = "preferences" | "plans" | "reviews";

const Context = createContext<Value|null>(null);
export function DemoProvider({children}:{children:React.ReactNode}) {
 const {user}=useAuth(); const [prefs,setPrefs]=useState<Preferences>({favoritos:[],convenioId:null}); const [plans,setPlans]=useState<Insurance[]>([]); const [reviews,setReviews]=useState<HospitalReview[]>([]); const account=useRef(user?.id); account.current=user?.id;
 const userId = user?.id;
 const [finishedFor, setFinishedFor] = useState<Partial<Record<Resource, string>>>({});
 const loadingPreferences = !!userId && finishedFor.preferences !== userId;
 const loadingPlans = !!userId && finishedFor.plans !== userId;
 const loadingReviews = !!userId && finishedFor.reviews !== userId;

 const refreshReviews = async () => {
   const data = await listReviews();
   if (account.current === userId) {
     setReviews(data);
     if (userId) setFinishedFor((current) => ({ ...current, reviews: userId }));
   }
 };

 useEffect(() => {
   const initialPrefs: Preferences = { favoritos: [], convenioId: null };
   const initialReviews: HospitalReview[] = [];
   setPrefs(initialPrefs);
   setPlans([]);
   setReviews(initialReviews);
   setFinishedFor({});
   if (!userId) return;

   let active = true;
   const load = async <T,>(resource: Resource, request: Promise<T>, apply: (data: T) => void, errorTitle: string) => {
     try {
       const data = await request;
       if (active && account.current === userId) apply(data);
     } catch (error) {
       if (active && account.current === userId) Alert.alert(errorTitle, getApiErrorMessage(error));
     } finally {
       if (active && account.current === userId) {
         setFinishedFor((current) => ({ ...current, [resource]: userId }));
       }
     }
   };

   // Preserve alterações e recargas concluídas enquanto os dados iniciais são buscados.
   void load(
     "preferences",
     preferences(),
     (data) => setPrefs((current) => current === initialPrefs ? data : current),
     "Erro ao carregar preferências",
   );
   void load("plans", listPlans(), setPlans, "Erro ao carregar convênios");
   void load(
     "reviews",
     listReviews(),
     (data) => setReviews((current) => current === initialReviews ? data : current),
     "Erro ao carregar avaliações",
   );

   return () => { active = false; };
 }, [userId]);
 const change=async(method:"put"|"delete",path:string)=>{const id=user?.id;try{const {data}=await api.request<Preferences>({method,url:path});if(account.current===id)setPrefs(data);}catch(e){Alert.alert("Não foi possível salvar",getApiErrorMessage(e));}};
 return (
   <Context.Provider value={{
     role: user?.role === "ADMIN" ? "ADMIN" : "USER",
     favorites: prefs.favoritos,
     insurances: prefs.convenioId ? [prefs.convenioId] : [],
     plans,
     reviews,
     loadingPreferences,
     loadingPlans,
     loadingReviews,
     refreshReviews,
     toggleFavorite: (id) => change(prefs.favoritos.includes(id) ? "delete" : "put", `/usuario/me/favoritos/${id}`),
     addInsurance: (id) => change("put", `/usuario/me/convenio/${id}`),
     removeInsurance: () => change("delete", "/usuario/me/convenio"),
     removeReview: async (id) => {
       try {
         await api.delete(`/comments/${id}`);
         if (account.current === userId) setReviews((current) => current.filter((review) => review.id !== id));
         return true;
       } catch (error) {
         Alert.alert("Erro ao excluir", getApiErrorMessage(error));
         return false;
       }
     },
   }}>
     {children}
   </Context.Provider>
 );
}
export function useMedupDemo(){const c=useContext(Context);if(!c)throw new Error("DemoProvider ausente");return c;}
