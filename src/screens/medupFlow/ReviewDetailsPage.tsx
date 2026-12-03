import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useAuth } from "../../features/auth/AuthContext";
import { useState } from "react";
import { Modal, Pressable, View } from "react-native";
import { Trash2, X } from "lucide-react-native";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { HospitalMiniCard } from "../../components/medupFlow/HospitalMiniCard";
import { StarRating } from "../../components/medupFlow/StarRating";
import { BodyText, CaptionText, CardRow, SoftButton, SoftButtonText, Subheading, WhiteCard } from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import { getHospitalWithReviews } from "../../features/medupDemo/data";
import { useHospitals } from "../../features/hospitals/HospitalsContext";
import { theme } from "../../style/theme";
import type { NavigationType } from "../../types/navigationType";
import { actionErrorMessage } from "../../utils/actionErrorMessage";
import { DeleteReviewButton, DeleteReviewText, ReviewPhoto } from "./style";

type Nav = NativeStackNavigationProp<NavigationType>;

export const ReviewDetailsPage = () => {
  const { params } = useRoute<RouteProp<NavigationType, "ReviewDetails">>();
  const navigation = useNavigation<Nav>();
  const { user } = useAuth();
  const { reviews, role, removeReview, loadingReviews } = useMedupDemo();
  const { findHospital, loading: loadingHospital } = useHospitals();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const review = reviews.find((item) => item.id === params.reviewId);

  if (loadingReviews || !review) return (
    <ScreenLayout title="Detalhes da avaliação">
      {loadingReviews ? <LoadingIndicator label="Carregando avaliação" placement="screen" /> : (
        <WhiteCard>
          <BodyText>{actionErrorMessage("carregar a avaliação")}</BodyText>
        </WhiteCard>
      )}
    </ScreenLayout>
  );

  const found = findHospital(review.hospitalId);
  const hospital = found ? getHospitalWithReviews(found, reviews) : undefined;
  const confirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    try {
      if (await removeReview(review.id)) navigation.goBack();
    } finally {
      setConfirming(false);
      setDeleting(false);
    }
  };

  return (
    <ScreenLayout title="Detalhes da avaliação">
      {hospital && <HospitalMiniCard hospital={hospital}
        onPress={() => navigation.navigate("HospitalProfile", { hospitalId: hospital.id })} />}
      {!hospital && (loadingHospital
        ? <LoadingIndicator label="Carregando hospital" />
        : <BodyText>{actionErrorMessage("carregar o hospital")}</BodyText>)}
      <WhiteCard>
        <View><Subheading>{review.author}</Subheading><CaptionText>{review.date}</CaptionText></View>
        <CardRow style={{ flexWrap: "wrap" }}>
          <StarRating value={review.overall} size={18} />
          <CaptionText>{review.overall.toFixed(1).replace(".", ",")} de 5</CaptionText>
        </CardRow>
        <BodyText style={{ color: "#193650" }}>{review.comment}</BodyText>
      </WhiteCard>
      <WhiteCard>
        <Subheading>Fotos da avaliação ({review.photos?.length ?? 0})</Subheading>
        {review.photos?.length ? review.photos.map((uri,i) => <ReviewPhoto key={i} source={{uri}} resizeMode="cover" accessibilityLabel={`Foto ${i+1} enviada por ${review.author}`} />) : <BodyText>Esta avaliação não possui fotos.</BodyText>}
      </WhiteCard>
      {(role === "ADMIN" || review.authorId === user?.id) && <>
        <DeleteReviewButton disabled={deleting} onPress={() => setConfirming(true)} accessibilityRole="button" accessibilityLabel="Excluir avaliação">
          <Trash2 size={18} color="#D52232" /><DeleteReviewText>Excluir avaliação</DeleteReviewText>
        </DeleteReviewButton>
        <Modal visible={confirming} transparent animationType="fade" onRequestClose={() => setConfirming(false)}>
          <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 24 }}>
            <WhiteCard accessibilityViewIsModal>
              <CardRow style={{ justifyContent: "space-between" }}>
                <Subheading>Excluir avaliação?</Subheading>
                <Pressable onPress={() => setConfirming(false)} accessibilityRole="button" accessibilityLabel="Fechar confirmação" style={{ padding: 12 }}><X size={22} color="#193650" /></Pressable>
              </CardRow>
              <BodyText>A avaliação de {review.author} será excluída. Essa ação não pode ser desfeita.</BodyText>
              <SoftButton style={{ flex: 0 }} onPress={() => setConfirming(false)} accessibilityRole="button"><SoftButtonText>Cancelar</SoftButtonText></SoftButton>
              <DeleteReviewButton
                disabled={deleting}
                onPress={confirmDelete}
                accessibilityRole="button"
                accessibilityLabel={deleting ? "Excluindo avaliação" : "Confirmar exclusão"}
                accessibilityState={{ busy: deleting, disabled: deleting }}
              >
                {deleting ? <LoadingIndicator label="Excluindo avaliação" placement="inline" color={theme.colors.redErro} /> : (
                  <DeleteReviewText>Confirmar exclusão</DeleteReviewText>
                )}
              </DeleteReviewButton>
            </WhiteCard>
          </View>
        </Modal>
      </>}
    </ScreenLayout>
  );
};
