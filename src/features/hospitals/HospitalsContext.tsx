import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { listarHospitais } from "../../services/hospitalService";
import { getApiErrorMessage } from "../../services/apiError";
import type { HospitalInfo } from "../medupDemo/data";
import { useMedupDemo } from "../medupDemo/DemoContext";

type Context = {
  hospitals: HospitalInfo[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  findHospital: (id: string) => HospitalInfo | undefined;
};
const HospitalsContext = createContext<Context | null>(null);
export function HospitalsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const { plans } = useMedupDemo();
  const [hospitalList, setHospitalList] = useState<HospitalInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    if (!userId) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError("");
    try {
      const data = await listarHospitais(controller.signal);
      if (!controller.signal.aborted) setHospitalList(data);
    } catch (error) {
      if (!controller.signal.aborted) {
        setHospitalList([]);
        setError(getApiErrorMessage(error));
      }
    } finally {
      if (!controller.signal.aborted) {
        request.current = null;
        setLoading(false);
      }
    }
  }, [userId]);

  useEffect(() => {
    setHospitalList([]);
    if (userId) {
      void refresh();
    } else {
      setLoading(false);
      setError("");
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
    hospitals, loading, error, refresh,
    findHospital: (id) => hospitals.find((hospital) => hospital.id === id),
  }}>{children}</HospitalsContext.Provider>;
}
export function useHospitals() {
  const context = useContext(HospitalsContext);
  if (!context) throw new Error("useHospitals requer HospitalsProvider");
  return context;
}
