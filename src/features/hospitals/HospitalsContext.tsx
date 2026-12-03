import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { listarHospitais } from "../../services/hospitalService";
import { actionErrorMessage } from "../../utils/actionErrorMessage";
import type { HospitalInfo } from "../medupDemo/data";
import { useMedupDemo } from "../medupDemo/DemoContext";

type Context = {
  hospitals: HospitalInfo[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  findHospital: (id: string) => HospitalInfo | undefined;
};
type HospitalRequest = {
  userId: string;
  hospitals: HospitalInfo[];
  loading: boolean;
  error: string;
};

const HospitalsContext = createContext<Context | null>(null);
const emptyHospitals: HospitalInfo[] = [];

export function HospitalsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const { plans } = useMedupDemo();
  const [requestState, setRequestState] = useState<HospitalRequest>();
  const request = useRef<AbortController | null>(null);
  const current = requestState?.userId === userId ? requestState : undefined;
  const hospitalList = current?.hospitals ?? emptyHospitals;
  const loading = Boolean(userId) && (current?.loading ?? true);

  const refresh = useCallback(async () => {
    if (!userId) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setRequestState((previous) => ({
      userId,
      hospitals: previous?.userId === userId ? previous.hospitals : emptyHospitals,
      loading: true,
      error: "",
    }));
    try {
      const data = await listarHospitais(controller.signal);
      if (!controller.signal.aborted) {
        setRequestState({ userId, hospitals: data, loading: false, error: "" });
      }
    } catch {
      if (!controller.signal.aborted) {
        setRequestState({
          userId,
          hospitals: emptyHospitals,
          loading: false,
          error: actionErrorMessage("carregar os hospitais"),
        });
      }
    } finally {
      if (!controller.signal.aborted) {
        request.current = null;
      }
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      void refresh();
    } else {
      setRequestState(undefined);
    }
    return () => request.current?.abort();
  }, [refresh, userId]);

  const hospitals = useMemo(() => {
    if (plans.length === 0) return hospitalList;
    const plansByHospital = new Map<string, string[]>();
    for (const plan of plans) {
      if (!Array.isArray(plan.hospitalIds)) continue;
      for (const hospitalId of new Set(plan.hospitalIds)) {
        const names = plansByHospital.get(hospitalId) ?? [];
        names.push(plan.name);
        plansByHospital.set(hospitalId, names);
      }
    }
    return hospitalList.map((hospital) => ({
      ...hospital,
      insurances: plansByHospital.get(hospital.id) ?? [],
    }));
  }, [hospitalList, plans]);

  return <HospitalsContext.Provider value={{
    hospitals, loading, error: current?.error ?? "", refresh,
    findHospital: (id) => hospitals.find((hospital) => hospital.id === id),
  }}>{children}</HospitalsContext.Provider>;
}
export function useHospitals() {
  const context = useContext(HospitalsContext);
  if (!context) throw new Error("useHospitals requer HospitalsProvider");
  return context;
}
