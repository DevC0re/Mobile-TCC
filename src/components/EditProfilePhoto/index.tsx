import { Camera, Trash2, UserRound } from "lucide-react-native";
import { theme } from "../../style/theme";
import { LoadingIndicator } from "../loadingIndicator";
import {
  Container,
  PhotoActions,
  ProfileImageContainer,
  ProfileImage,
  ChangePhotoButton,
  ChangePhotoText,
  DeletePhotoButton,
  DeletePhotoText,
} from "./style";

interface EditProfilePhotoProps {
  image?: string | null;
  onPress?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  loading?: boolean;
  removing?: boolean;
}

export const EditProfilePhoto = ({
  image,
  onPress,
  onRemove,
  disabled = false,
  loading = false,
  removing = false,
}: EditProfilePhotoProps) => {
  const actionsDisabled = disabled || loading || removing;

  return (
    <Container>
      <ProfileImageContainer>
        {image ? <ProfileImage source={{ uri: image }} /> : <UserRound size={42} />}
      </ProfileImageContainer>
      <PhotoActions>
        <ChangePhotoButton
          onPress={onPress}
          disabled={actionsDisabled}
          accessibilityRole="button"
          accessibilityLabel="Alterar foto do perfil"
          accessibilityState={{ busy: loading, disabled: actionsDisabled }}
        >
          {loading ? <LoadingIndicator label="Salvando foto do perfil" placement="inline" /> : <Camera size={22} />}
          <ChangePhotoText>Alterar foto</ChangePhotoText>
        </ChangePhotoButton>
        {Boolean(image) && onRemove && (
          <DeletePhotoButton
            onPress={onRemove}
            disabled={actionsDisabled}
            accessibilityRole="button"
            accessibilityLabel="Excluir foto do perfil"
            accessibilityState={{ busy: removing, disabled: actionsDisabled }}
          >
            {removing ? (
              <LoadingIndicator label="Excluindo foto do perfil" placement="inline" color={theme.colors.redSurface} />
            ) : (
              <Trash2 size={22} color={theme.colors.redSurface} />
            )}
            <DeletePhotoText>Excluir foto</DeletePhotoText>
          </DeletePhotoButton>
        )}
      </PhotoActions>
    </Container>
  );
};
