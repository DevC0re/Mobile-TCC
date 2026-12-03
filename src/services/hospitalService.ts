import { api } from "../api/api";
import type { HospitalResponseDTO } from "../types/apiTypes";
import type { HospitalInfo } from "../features/medupDemo/data";
import { getHospitalCatalogInfo } from "../features/hospitals/hospitalCatalog";
import defaultHospitalImage from "../assets/img.png";

interface PageMetadata {
  totalElements?: number;
  totalPages?: number;
  number?: number;
  size?: number;
}

interface PageResponse<T> extends PageMetadata {
  content: T[];
  page?: PageMetadata;
}

async function buscarHospitais(signal?: AbortSignal): Promise<HospitalResponseDTO[]> {
  type HospitalPage = PageResponse<HospitalResponseDTO>;
  const { data: first } = await api.get<HospitalResponseDTO[] | HospitalPage>(
    "/hospitais",
    { signal },
  );

  if (Array.isArray(first)) return first;
  if (!Array.isArray(first?.content)) {
    throw new Error("A API não retornou uma lista válida de hospitais.");
  }

  const metadata = first.page ?? first;
  const { size, totalElements, number: firstPage = 0 } = metadata;
  const totalPages = metadata.totalPages ??
    (size && size > 0 && totalElements !== undefined ? Math.ceil(totalElements / size) : 1);
  if (!Number.isSafeInteger(totalPages) || totalPages < 0 ||
      !Number.isSafeInteger(firstPage) || firstPage < 0) {
    throw new Error("A API retornou metadados de paginação inválidos para hospitais.");
  }
  const hospitals = [...first.content];

  for (let page = firstPage + 1; page < totalPages; page++) {
    const { data } = await api.get<HospitalPage>("/hospitais", {
      params: { page },
      signal,
    });
    const receivedPage = data?.page?.number ?? data?.number;
    if (!Array.isArray(data?.content) || (receivedPage !== undefined && receivedPage !== page)) {
      throw new Error(`A API não retornou a página esperada de hospitais (${page}).`);
    }
    for (const hospital of data.content) hospitals.push(hospital);
  }

  return hospitals;
}

export async function listarHospitais(signal?: AbortSignal): Promise<HospitalInfo[]> {
  const hospitals = await buscarHospitais(signal);
  return hospitals.map((item): HospitalInfo => {
    const address = item.endereco;
    const street = [address?.logradouro, address?.numero].filter(Boolean).join(", ");
    const city = [address?.cidade, address?.estado].filter(Boolean).join(" - ");

    return {
      id: item.id,
      name: item.name,
      address: street || item.address || "Endereço não informado",
      city,
      phone: item.phone || undefined,
      image: item.photo ? { uri: item.photo } : defaultHospitalImage,
      rating: 0,
      reviewCount: 0,
      ...getHospitalCatalogInfo(item.id, item.cnpj),
      description: "O hospital ainda não cadastrou informações adicionais.",
      specialties: item.especialidadesAvaliadas ?? [],
      insurances: [],
    };
  });
}
