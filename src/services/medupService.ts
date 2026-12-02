import { api } from "../api/api";
import type { HospitalReview, RatingScores } from "../features/medupDemo/data";
export type Insurance = { id: string; name: string; hospitalIds: string[] };
export type Preferences = { favoritos: string[]; convenioId: string | null };
const scores = ["VERY_POOR", "POOR", "AVERAGE", "GOOD", "EXCELLENT"];
type Comment = { commentsId: string; hospitalsID: string; usersId: string; author: string; date: string; comment: string; assessment: string; status: string; atendimento: number; estrutura: number; limpeza: number; organizacao: number; photos?: {url:string}[] };
export async function listPlans(): Promise<Insurance[]> {
 const { data } = await api.get<Insurance[]>("/convenio");
 if (!Array.isArray(data) || data.some((plan) => typeof plan?.id !== "string" || typeof plan.name !== "string")) {
  throw new Error("A API não retornou uma lista válida de convênios.");
 }
 return data;
}
export const preferences = async () => (await api.get<Preferences>("/usuario/me/preferencias")).data;
export const listReviews = async (): Promise<HospitalReview[]> => (await api.get<Comment[]>("/comments")).data.filter(c => c.status === "APPROVED").map(c => ({id:c.commentsId,hospitalId:c.hospitalsID,authorId:c.usersId,author:c.author,date:c.date,comment:c.comment,overall:Math.max(1,scores.indexOf(c.assessment)+1),scores:{Atendimento:c.atendimento??0,Estrutura:c.estrutura??0,Limpeza:c.limpeza??0,Organização:c.organizacao??0},photos:c.photos?.map(p=>p.url),photoUri:c.photos?.[0]?.url}));
export async function uploadImage(path: string, uri: string, mime?: string | null, method: "post"|"put" = "post") {
 const type = mime || (/\.png(?:$|\?)/i.test(uri) ? "image/png" : "image/jpeg");
 if (!["image/jpeg", "image/png"].includes(type)) throw new Error("Selecione uma imagem JPEG ou PNG.");
 const form = new FormData();
 form.append("file", { uri, type, name: type === "image/png" ? "photo.png" : "photo.jpg" } as unknown as Blob);
 return api.request({url:path,method,data:form,headers:{"Content-Type":"multipart/form-data"}});
}
export async function publishReview(hospitalId:string, comment:string, overall:number, ratings:RatingScores) {
 return (await api.post<Comment>("/comments",{hospitaisId:hospitalId,comments:comment,assessment:scores[Math.round(overall)-1],atendimento:ratings.Atendimento,estrutura:ratings.Estrutura,limpeza:ratings.Limpeza,organizacao:ratings.Organização})).data.commentsId;
}
