import { api } from "../api/api";
import type { HospitalResponseDTO } from "../types/apiTypes";
import type { HospitalInfo } from "../features/medupDemo/data";
import defaultHospitalImage from "../assets/img.png";

interface PageResponse<T> {
  content: T[];
  totalElements?: number;
  totalPages?: number;
  number?: number;
  size?: number;
}

export async function listarHospitais(): Promise<HospitalInfo[]> {
  try {
    const { data } = await api.get<
        HospitalResponseDTO[] | PageResponse<HospitalResponseDTO>
    >("/hospitais");

    

    const { data: plans } = await api.get<{name: string; hospitalIds?: string[]}[]>("/convenio");
    const hospitais = Array.isArray(data)
        ? data
        : data?.content;

    // Verifica se a resposta é válida
    if (!Array.isArray(hospitais)) {
      throw new Error(
          "A API não retornou uma lista válida de hospitais."
      );
    }

    console.log("Total de hospitais recebidos:", hospitais.length);

    // Converte os dados da API para HospitalInfo
    return hospitais.map((item): HospitalInfo => {
      const address = item.endereco;

      const street = [
        address?.logradouro,
        address?.numero,
      ]
          .filter(Boolean)
          .join(", ");

      const city = [
        address?.cidade,
        address?.estado,
      ]
          .filter(Boolean)
          .join(" - ");

      return {
        id: item.id,
        name: item.name,
        address:
            street || item.address || "Endereço não informado",
        city: city,
        phone: item.phone || undefined,

        // Imagem padrão enquanto a API não fornece fotos
        image: item.photo ? { uri: item.photo } : defaultHospitalImage,

        // Valores padrão
        rating: 0,
        reviewCount: 0,
        openNow: null,
        ownership: null,

        description:
            "O hospital ainda não cadastrou informações adicionais.",

        specialties: item.especialidadesAvaliadas ?? [],
        insurances: plans.filter(p => p.hospitalIds?.includes(item.id)).map(p => p.name),
        vaccines: [],
      };
    });
  } catch (error) {
    console.error("Erro ao listar hospitais:", error);
    throw error;
  }
}
