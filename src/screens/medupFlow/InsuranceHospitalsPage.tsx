import { useRoute, type RouteProp } from "@react-navigation/native";
import { CardHospital } from "../../components/cardHospital";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { BodyText, SectionSpace, Subheading } from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import type { NavigationType } from "../../types/navigationType";
import { actionErrorMessage } from "../../utils/actionErrorMessage";
import { InsuranceBrand, InsuranceBrandText } from "./style";

export const InsuranceHospitalsPage = () => {
  const { params } = useRoute<RouteProp<NavigationType, "InsuranceHospitals">>();
  const { plans, loadingPlans } = useMedupDemo();
  const insurance = plans.find((item) => item.id === params.insuranceId);
  const { hospitals: allHospitals, loading: loadingHospitals, error: hospitalsError } = useHospitals();

  if (!insurance) return (
    <ScreenLayout title="Perfil do convênio" navbar>
      {loadingPlans
        ? <LoadingIndicator label="Carregando convênio" placement="screen" />
        : <BodyText>{actionErrorMessage("carregar o convênio")}</BodyText>}
    </ScreenLayout>
  );

  const hospitals = allHospitals.filter((hospital) => insurance.hospitalIds?.includes(hospital.id));
  const hasHospitalLinks = Boolean(insurance.hospitalIds?.length);
  const loading = loadingHospitals && hasHospitalLinks && hospitals.length === 0;

  return (
    <ScreenLayout title="Perfil do convênio" navbar>
      <InsuranceBrand>
        <InsuranceBrandText style={insurance.id !== "amil" ? { fontSize: 25 } : undefined}>
          {insurance.name}
        </InsuranceBrandText>
      </InsuranceBrand>
      <Subheading>Hospitais que aceitam {insurance.name}</Subheading>
      <SectionSpace>
        {loading && <LoadingIndicator label="Carregando hospitais do convênio" />}
        {hospitals.map((hospital) => (
          <CardHospital key={hospital.id} hospital={hospital} />
        ))}
        {!loading && hospitals.length === 0 && (
          <BodyText>{hasHospitalLinks && hospitalsError
            ? actionErrorMessage("carregar os hospitais do convênio")
            : "Nenhum hospital está disponível para este convênio."}</BodyText>
        )}
      </SectionSpace>
    </ScreenLayout>
  );
};
