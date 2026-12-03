import * as ImagePicker from "expo-image-picker";
import { publishReview, uploadImage } from "../../services/medupService";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { useRef, useState } from "react";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Camera, ImagePlus, X } from "lucide-react-native";
import { Alert, Keyboard, ScrollView } from "react-native";
import { Button } from "../../components/button";
import { CardHospital } from "../../components/cardHospital";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { BodyText, CaptionText, CardRow, FlexContent, Heading, Subheading, WhiteCard } from "../../components/medupFlow/style";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import { theme } from "../../style/theme";
import type { NavigationType } from "../../types/navigationType";
import { actionErrorMessage, showActionError } from "../../utils/actionErrorMessage";
import { CommentInput, IconPressable, PhotoPicker, PreviewImage } from "./style";

type Nav = NativeStackNavigationProp<NavigationType>;

export const ReviewReportPage = () => {
  const { params } = useRoute<RouteProp<NavigationType, "ReviewReport">>();
  const navigation = useNavigation<Nav>();
  const { findHospital, loading: loadingHospital } = useHospitals();
  const hospital = findHospital(params.hospitalId);
  const [comment, setComment] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const { refreshReviews } = useMedupDemo();
  const [busy, setBusy] = useState(false);
  const [mime, setMime] = useState<string | null>(null);
  const choosePhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.8 });
      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
        setMime(result.assets[0].mimeType ?? null);
      }
    } catch {
      showActionError("selecionar a foto");
    }
  };
  const submit = async () => {
    if (busy || !comment.trim()) return;
    setBusy(true);
    Keyboard.dismiss();
    try {
      const id = await publishReview(params.hospitalId, comment.trim(), params.overall, params.scores);
      try {
        if (photoUri) await uploadImage(`/comments/${id}/photos`, photoUri, mime);
      } catch {
        Alert.alert("Avaliação publicada sem foto", actionErrorMessage("enviar a foto"));
      }
      try {
        await refreshReviews();
      } catch {
        Alert.alert("Avaliação publicada", actionErrorMessage("atualizar a lista de avaliações"));
      }
      navigation.navigate("HospitalReviews", { hospitalId: params.hospitalId });
    } catch {
      showActionError("publicar a avaliação");
    } finally {
      setBusy(false);
    }
  };

  if (!hospital) return (
    <ScreenLayout title="Seu relato">
      {loadingHospital ? <LoadingIndicator label="Carregando hospital" placement="screen" /> : <BodyText>{actionErrorMessage("carregar o hospital")}</BodyText>}
    </ScreenLayout>
  );
  return (
    <ScreenLayout title="Seu relato" scrollRef={scrollRef}>
      <CardHospital hospital={hospital} showFavorite={false} />
      <Subheading>Conte como foi seu atendimento</Subheading>
      <WhiteCard>
        <CommentInput
          multiline
          maxLength={500}
          value={comment}
          onChangeText={setComment}
          placeholder="Descreva sua experiência no hospital. Você pode falar sobre atendimento, estrutura ou tempo de espera."
          placeholderTextColor="#8299A8"
          accessibilityLabel="Relato do atendimento"
          onFocus={() => scrollRef.current?.scrollTo({ y: 120, animated: true })}
        />
        <CaptionText>{comment.length} / 500</CaptionText>
      </WhiteCard>
      <WhiteCard>
        <Subheading>Foto da avaliação (opcional)</Subheading>
        {photoUri ? (
          <CardRow>
            <PreviewImage source={{ uri: photoUri }} />
            <FlexContent>
              <BodyText>Imagem selecionada</BodyText>
              <PhotoPicker onPress={choosePhoto} style={{ minHeight: 34, alignSelf: "flex-start", paddingHorizontal: 12 }}>
                <BodyText>Trocar imagem</BodyText>
              </PhotoPicker>
            </FlexContent>
            <IconPressable onPress={() => setPhotoUri(null)} accessibilityLabel="Remover foto">
              <X size={22} color={theme.colors.navy} />
            </IconPressable>
          </CardRow>
        ) : (
          <PhotoPicker onPress={choosePhoto} accessibilityRole="button" accessibilityLabel="Selecionar foto">
            <ImagePlus size={21} color={theme.colors.teal} />
            <Subheading style={{ color: theme.colors.teal }}>Selecionar imagem</Subheading>
          </PhotoPicker>
        )}
        <CaptionText>Anexe uma imagem opcional de até 5 MB.</CaptionText>
      </WhiteCard>
      <Button title="Publicar avaliação" loading={busy} disabled={!comment.trim()} onPress={submit} />
      <Button title="Voltar" outlined onPress={() => navigation.goBack()} />
    </ScreenLayout>
  );
};
