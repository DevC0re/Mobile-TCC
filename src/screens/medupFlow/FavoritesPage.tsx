import { CardHospital } from "../../components/cardHospital";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { BodyText, SectionSpace, WhiteCard } from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import { actionErrorMessage } from "../../utils/actionErrorMessage";

export const FavoritesPage = () => {
  const { favorites, loadingPreferences } = useMedupDemo();
  const { hospitals: allHospitals, loading: loadingHospitals } = useHospitals();
  const hospitals = allHospitals.filter((hospital) => favorites.includes(hospital.id));
  const loading = loadingPreferences || (loadingHospitals && favorites.length > 0 && hospitals.length === 0);

  return (
    <ScreenLayout title="Favoritos" navbar>
      {loading ? <LoadingIndicator label="Carregando favoritos" placement="screen" /> : (
        <SectionSpace>
          {hospitals.map((hospital) => (
            <CardHospital key={hospital.id} hospital={hospital} />
          ))}
          {hospitals.length === 0 && (
            <WhiteCard>
              <BodyText>{favorites.length > 0
                ? actionErrorMessage("carregar os hospitais favoritos")
                : "Você ainda não tem hospitais favoritos. Abra o perfil de um hospital e toque no coração para adicioná-lo."}</BodyText>
            </WhiteCard>
          )}
        </SectionSpace>
      )}
    </ScreenLayout>
  );
};
