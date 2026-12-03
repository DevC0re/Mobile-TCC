import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Clock, Heart, Info, Plus, ShieldPlus, Star, Syringe } from "lucide-react-native";
import { useState } from "react";
import { Alert, Linking } from "react-native";
import { Button } from "../../components/button";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import {
  BodyText, CaptionText, CardRow, FlexContent, Heading, SectionSpace,
  SmallButtonRow, SoftButton, SoftButtonText, Subheading, WhiteCard,
} from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { getHospitalWithReviews } from "../../features/medupDemo/data";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import { theme } from "../../style/theme";
import type { NavigationType } from "../../types/navigationType";
import { HeaderRow, IconPressable, LargeHospitalImage } from "./style";

type Nav = NativeStackNavigationProp<NavigationType>;

const HospitalSourceLink = ({ source, service }: { source: string; service: string }) => (
  <CaptionText
    accessibilityRole="link"
    accessibilityLabel={`Ver fonte de ${service}`}
    style={{ textDecorationLine: "underline" }}
    onPress={() => void Linking.openURL(source)
      .catch(() => Alert.alert("Não foi possível abrir a fonte dos dados."))}
  >
    Ver fonte
  </CaptionText>
);

export const HospitalProfilePage = () => {
  const { params } = useRoute<RouteProp<NavigationType, "HospitalProfile">>();
  const navigation = useNavigation<Nav>();
  const { reviews, favorites, toggleFavorite, loadingPreferences, loadingPlans, loadingReviews } = useMedupDemo();
  const { findHospital, loading: loadingHospital } = useHospitals();
  const found = findHospital(params.hospitalId);
  const hospital = found ? getHospitalWithReviews(found, reviews) : undefined;
  const [savingFavorite, setSavingFavorite] = useState(false);

  if (!hospital) return (
    <ScreenLayout title="Perfil do hospital">
      {loadingHospital
        ? <LoadingIndicator label="Carregando hospital" placement="screen" />
        : <BodyText>Hospital não encontrado. Atualize a lista na Home.</BodyText>}
    </ScreenLayout>
  );
  const favorite = favorites.includes(hospital.id);
  const hours = hospital.details?.hours ?? [];
  const vaccination = hospital.details?.vaccines ?? [];

  const changeFavorite = async () => {
    if (loadingPreferences || savingFavorite) return;
    setSavingFavorite(true);
    try {
      await toggleFavorite(hospital.id);
    } finally {
      setSavingFavorite(false);
    }
  };

  const openDirections = async () => {
    const query = encodeURIComponent(`${hospital.name}, ${hospital.city}`);
    try {
      await Linking.openURL(`https://www.openstreetmap.org/search?query=${query}`);
    } catch {
      Alert.alert("Mapa indisponível", "Não foi possível abrir o OpenStreetMap.");
    }
  };

  const callHospital = async () => {
    if (!hospital.phone) {
      Alert.alert("Telefone indisponível", "O telefone não está cadastrado no servidor.");
      return;
    }
    try {
      await Linking.openURL(`tel:${hospital.phone}`);
    } catch {
      Alert.alert("Ligação indisponível", "Não foi possível abrir o aplicativo de telefone.");
    }
  };

  return (
    <ScreenLayout title="Perfil do hospital">
      <WhiteCard>
        <LargeHospitalImage source={hospital.image} resizeMode="cover" />
        <HeaderRow>
          <Heading numberOfLines={2} style={{ flex: 1 }}>{hospital.name}</Heading>
          <IconPressable
            onPress={changeFavorite}
            disabled={loadingPreferences || savingFavorite}
            accessibilityRole="button"
            accessibilityLabel={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            accessibilityState={{ busy: loadingPreferences || savingFavorite, disabled: loadingPreferences || savingFavorite }}
          >
            {loadingPreferences || savingFavorite ? (
              <LoadingIndicator label={savingFavorite ? "Salvando favorito" : "Carregando favoritos"} placement="inline" />
            ) : (
              <Heart size={24} color={favorite ? "#C63040" : theme.colors.navy} fill={favorite ? "#C63040" : "none"} />
            )}
          </IconPressable>
        </HeaderRow>
        <IconPressable
          style={{ alignSelf: "flex-start", minHeight: 30, flexDirection: "row", gap: 5 }}
          onPress={() => navigation.navigate("HospitalReviews", { hospitalId: hospital.id })}
        >
          {loadingReviews ? <LoadingIndicator label="Carregando avaliações" placement="inline" /> : (
            <>
              <Star size={15} color={theme.colors.navy} fill={theme.colors.navy} />
              <Subheading>{hospital.reviewCount ? `${hospital.rating.toFixed(1).replace(".", ",")} (${hospital.reviewCount} avaliações)` : "Avaliações indisponíveis"}</Subheading>
            </>
          )}
        </IconPressable>
        <SmallButtonRow>
          <SoftButton onPress={openDirections}><SoftButtonText>Como chegar</SoftButtonText></SoftButton>
          <SoftButton style={{ backgroundColor: theme.colors.navy }} onPress={callHospital}>
            <SoftButtonText style={{ color: theme.colors.white }}>Ligar</SoftButtonText>
          </SoftButton>
        </SmallButtonRow>
      </WhiteCard>
      <WhiteCard>
        <CardRow>
          <Clock size={23} color={theme.colors.teal} />
          <Subheading>Horário de funcionamento</Subheading>
        </CardRow>
        {hours.length === 0 && <BodyText>Horário não informado.</BodyText>}
        {hours.map(({ service, schedule, source }) => (
          <SectionSpace key={service}>
            <Subheading>{service}</Subheading>
            <BodyText>{schedule}</BodyText>
            <HospitalSourceLink source={source} service={service} />
          </SectionSpace>
        ))}
      </WhiteCard>
      <WhiteCard>
        <CardRow>
          <Info size={23} color={theme.colors.teal} />
          <FlexContent>
            <Subheading>Sobre o hospital</Subheading>
            <BodyText>{hospital.description}</BodyText>
            {hospital.ownership && (
              <BodyText>Tipo: {hospital.ownership === "publico" ? "Público" : "Privado"}</BodyText>
            )}
          </FlexContent>
        </CardRow>
      </WhiteCard>
      <WhiteCard>
        <CardRow>
          <Plus size={23} color={theme.colors.teal} />
          <FlexContent>
            <Subheading>Especialidades</Subheading>
            <BodyText>{hospital.specialties.length ? hospital.specialties.join(", ") : "Não informadas pelo servidor."}</BodyText>
          </FlexContent>
        </CardRow>
      </WhiteCard>
      <WhiteCard>
        <CardRow>
          <ShieldPlus size={23} color={theme.colors.teal} />
          <FlexContent>
            <Subheading>Convênios aceitos</Subheading>
            {loadingPlans ? <LoadingIndicator label="Carregando convênios aceitos" /> : (
              <BodyText>{hospital.insurances.length ? hospital.insurances.join(", ") : "Não informados pelo servidor."}</BodyText>
            )}
          </FlexContent>
        </CardRow>
      </WhiteCard>
      <WhiteCard>
        <CardRow>
          <Syringe size={23} color={theme.colors.teal} />
          <Subheading>Vacinas</Subheading>
        </CardRow>
        {vaccination.length === 0 && (
          <BodyText>{hospital.vaccines?.length ? hospital.vaccines.join(" • ") : "Vacinas não informadas."}</BodyText>
        )}
        {vaccination.map(({ service, schedule, vaccines, source }) => (
          <SectionSpace key={service}>
            <Subheading>{service}</Subheading>
            {schedule && <BodyText>{schedule}</BodyText>}
            <BodyText>{vaccines?.length ? vaccines.join(" • ") : "Imunizantes não discriminados pela fonte."}</BodyText>
            <HospitalSourceLink source={source} service={service} />
          </SectionSpace>
        ))}
        <CaptionText>Confirme a disponibilidade diretamente com a unidade.</CaptionText>
      </WhiteCard>
      <Button title="Ver avaliações" outlined onPress={() => navigation.navigate("HospitalReviews", { hospitalId: hospital.id })} />
    </ScreenLayout>
  );
};
