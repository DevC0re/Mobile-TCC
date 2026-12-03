import { Camera, UserRound } from "lucide-react-native";
import { LoadingIndicator } from "../loadingIndicator";
import {
  Container,
  ProfileImageContainer,
  ProfileImage,
  ChangePhotoButton,
  ChangePhotoText,
} from "./style";

interface EditProfilePhotoProps {
  image?: string | null;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const EditProfilePhoto = ({ image, onPress, disabled, loading = false }: EditProfilePhotoProps) => {
  return (
    <Container>
      <ProfileImageContainer>
        {image ? <ProfileImage source={{ uri: image }} /> : <UserRound size={42} />}
      </ProfileImageContainer>
      <ChangePhotoButton
        onPress={onPress}
        disabled={disabled || loading}
        accessibilityRole="button"
        accessibilityLabel="Alterar foto do perfil"
        accessibilityState={{ busy: loading, disabled: disabled || loading }}
      >
        {loading ? <LoadingIndicator label="Salvando foto do perfil" placement="inline" /> : <Camera size={22} />}
        <ChangePhotoText>Alterar foto</ChangePhotoText>
      </ChangePhotoButton>
    </Container>
  );
};
