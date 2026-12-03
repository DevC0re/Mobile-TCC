import { useRoute, type RouteProp } from "@react-navigation/native";
import { CardHospital } from "../../components/cardHospital";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { BodyText, SectionSpace, Subheading } from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import type { NavigationType } from "../../types/navigationType";
import { InsuranceBrand, InsuranceBrandText } from "./style";

export const InsuranceHospitalsPage = () => {
  const { params } = useRoute<RouteProp<NavigationType, "InsuranceHospitals">>();
  const { plans, loadingPlans } = useMedupDemo();
  const plan = plans.find((item) => item.id === params.insuranceId);
  const { hospitals: allHospitals, loading: loadingHospitals } = useHospitals();

  if (!plan && loadingPlans) return (
    <ScreenLayout title="Perfil do convênio" navbar>
      <LoadingIndicator label="Carregando convênio" placement="screen" />
    </ScreenLayout>
  );

  const insurance = plan ?? { id: params.insuranceId, name: "Convênio", hospitalIds: [] };
  const hospitals = allHospitals.filter((hospital) => insurance.hospitalIds?.includes(hospital.id));
  const loading = loadingHospitals && !!insurance.hospitalIds?.length && hospitals.length === 0;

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
        {!loading && hospitals.length === 0 && <BodyText>Nenhum vínculo entre hospitais e convênios foi informado pela API.</BodyText>}
      </SectionSpace>
    </ScreenLayout>
  );
};
