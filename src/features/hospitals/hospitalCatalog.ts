import type { HospitalDetails } from "./hospitalDetailsTypes";
import { hospitalOwnershipByCnpj } from "./hospitalOwnership";
import { privateHospitalDetails } from "./privateHospitalDetails";
import { publicHospitalDetails } from "./publicHospitalDetails";

const detailsById: Readonly<Record<string, HospitalDetails | undefined>> = {
  ...publicHospitalDetails,
  ...privateHospitalDetails,
};

export function getHospitalCatalogInfo(id: string, cnpj: string | null) {
  const digits = cnpj?.replace(/\D/g, "");

  return {
    details: detailsById[id],
    ownership: digits?.length === 14 ? hospitalOwnershipByCnpj[digits] ?? null : null,
  };
}
