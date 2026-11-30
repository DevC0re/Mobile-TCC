import React, { createContext, useContext, useEffect, useState, useRef } from "react";
import { Alert } from "react-native";
import { useAuth } from "../auth/AuthContext";
import { api } from "../../api/api";
import { getApiErrorMessage } from "../../services/apiError";
import { listPlans, listReviews, preferences, type Insurance, type Preferences } from "../../services/medupService";
import type { HospitalReview } from "./data";
interface Value { role: "ADMIN"|"USER"; favorites:string[]; insurances:string[]; plans:Insurance[]; reviews:HospitalReview[]; toggleFavorite:(id:string)=>Promise<void>; addInsurance:(id:string)=>Promise<void>; removeInsurance:(id:string)=>Promise<void>; removeReview:(id:string)=>Promise<boolean>; refreshReviews:()=>Promise<void> }
const Context = createContext<Value|null>(null);
export function DemoProvider({children}:{children:React.ReactNode}) {
 const {user}=useAuth(); const [prefs,setPrefs]=useState<Preferences>({favoritos:[],convenioId:null}); const [plans,setPlans]=useState<Insurance[]>([]); const [reviews,setReviews]=useState<HospitalReview[]>([]); const account=useRef(user?.id); account.current=user?.id;
 const refreshReviews=async()=>{const id=user?.id; const data=await listReviews(); if(account.current===id)setReviews(data);};
 useEffect(()=>{setPrefs({favoritos:[],convenioId:null});setPlans([]);setReviews([]); if(!user)return; let active=true; Promise.all([preferences(),listPlans(),listReviews()]).then(([p,i,r])=>{if(active){setPrefs(p);setPlans(i);setReviews(r);}}).catch(e=>{if(active)Alert.alert("Erro ao carregar dados",getApiErrorMessage(e));});return()=>{active=false;};},[user?.id]);
 const change=async(method:"put"|"delete",path:string)=>{const id=user?.id;try{const {data}=await api.request<Preferences>({method,url:path});if(account.current===id)setPrefs(data);}catch(e){Alert.alert("Não foi possível salvar",getApiErrorMessage(e));}};
 return <Context.Provider value={{role:user?.role==="ADMIN"?"ADMIN":"USER",favorites:prefs.favoritos,insurances:prefs.convenioId?[prefs.convenioId]:[],plans,reviews,refreshReviews,toggleFavorite:id=>change(prefs.favoritos.includes(id)?"delete":"put",`/usuario/me/favoritos/${id}`),addInsurance:id=>change("put",`/usuario/me/convenio/${id}`),removeInsurance:()=>change("delete","/usuario/me/convenio"),removeReview:async id=>{try{await api.delete(`/comments/${id}`);setReviews(r=>r.filter(x=>x.id!==id));return true;}catch(e){Alert.alert("Erro ao excluir",getApiErrorMessage(e));return false;}}}}>{children}</Context.Provider>;
}
export function useMedupDemo(){const c=useContext(Context);if(!c)throw new Error("DemoProvider ausente");return c;}
