import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Main } from "./style";
import { Header } from "../../../components/header";
import { NavBar } from "../../../components/navBar";
import { EditProfilePhoto } from "../../../components/EditProfilePhoto";
import { FormEdit } from "../../../components/formEditPage";
import { Button } from "../../../components/button";
import { LoadingIndicator } from "../../../components/loadingIndicator";
import { theme } from "../../../style/theme";
import { useAuth } from "../../../features/auth/AuthContext";
import { getApiErrorMessage } from "../../../services/apiError";
import type { NavigationType } from "../../../types/navigationType";

export const EditPage = () => {
  const { user, photoUri, changeProfilePhoto, removeProfilePhoto, updateName } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<NavigationType, "EditPage">>();
  const accountEmail = user?.email;
  const [name, setName] = useState(user?.name ?? "");
  const [saving, setSaving] = useState(false);
  const [changingPhoto, setChangingPhoto] = useState(false);
  const [removingPhoto, setRemovingPhoto] = useState(false);
  const [password, setPassword] = useState("");
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const save = async () => {
    if (saving) return;
    if (!name.trim()) return Alert.alert("Dados incompletos", "Digite seu nome.");
    setSaving(true);
    try {
      await updateName(name.trim(), password);
      setPassword("");
      Alert.alert("Perfil atualizado", "Seu nome foi salvo com sucesso.");
    } catch (error) {
      Alert.alert("Erro ao atualizar", getApiErrorMessage(error));
    } finally { setSaving(false); }
  };

  const pickPhoto = async (source: "gallery" | "camera") => {
    if (changingPhoto || removingPhoto) return;
    setChangingPhoto(true);
    try {
      if (source === "camera") {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          Alert.alert("Permissão necessária", "Permita o acesso à câmera nas configurações do celular.");
          return;
        }
      }
      const options: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      };
      const result = source === "gallery"
        ? await ImagePicker.launchImageLibraryAsync(options)
        : await ImagePicker.launchCameraAsync(options);
      if (result.canceled || !result.assets?.[0]?.uri) return;
      const asset = result.assets[0];
      await changeProfilePhoto(asset.uri, asset.mimeType, asset.fileSize);
      Alert.alert("Foto alterada", "Sua foto foi salva neste dispositivo.");
    } catch (error) {
      Alert.alert("Não foi possível alterar a foto", error instanceof Error ? error.message : "Tente novamente.");
    } finally {
      setChangingPhoto(false);
    }
  };

  const openPhotoOptions = () => {
    if (changingPhoto || removingPhoto) return;
    if (Platform.OS === "web") {
      void pickPhoto("gallery");
      return;
    }
    Alert.alert("Foto de perfil", "Como deseja alterar sua foto?", [
      { text: "Galeria", onPress: () => { void pickPhoto("gallery"); } },
      { text: "Câmera", onPress: () => { void pickPhoto("camera"); } },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  const removePhoto = async () => {
    if (changingPhoto || removingPhoto) return;
    setRemovingPhoto(true);
    try {
      await removeProfilePhoto();
    } catch {
      Alert.alert("Erro", "Não foi possível remover sua foto.");
    } finally {
      setRemovingPhoto(false);
    }
  };

  const confirmRemovePhoto = () => {
    if (Platform.OS === "web") {
      void removePhoto();
      return;
    }
    Alert.alert(
    "Remover foto?", "A foto será removida do seu perfil neste dispositivo.", [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: removePhoto },
    ],
    );
  };

  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () => setKeyboardVisible(true));
    const hide = Keyboard.addListener("keyboardDidHide", () => setKeyboardVisible(false));
    return () => { show.remove(); hide.remove(); };
  }, []);

  return (
    <Main>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: theme.colors.skyBlue }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Header title="Editar perfil" />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            flexGrow: 1, padding: 20, paddingBottom: 30, gap: 20,
            justifyContent: keyboardVisible ? "flex-start" : "space-between",
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <EditProfilePhoto image={photoUri} onPress={openPhotoOptions} disabled={removingPhoto} loading={changingPhoto} />
          {photoUri && (
            <Pressable
              onPress={confirmRemovePhoto}
              disabled={changingPhoto || removingPhoto}
              accessibilityRole="button"
              accessibilityLabel="Remover foto do perfil"
              accessibilityState={{ busy: removingPhoto, disabled: changingPhoto || removingPhoto }}
              style={{ alignSelf: "center", padding: 8 }}
            >
              {removingPhoto ? (
                <LoadingIndicator label="Removendo foto do perfil" placement="inline" color={theme.colors.redSurface} />
              ) : (
                <Text style={{ color: theme.colors.redSurface, textDecorationLine: "underline" }}>
                  Remover foto
                </Text>
              )}
            </Pressable>
          )}

          <FormEdit name={name} email={user?.email ?? ""} onChangeName={setName} password={password} onChangePassword={setPassword} />
          <View style={{ gap: 12 }}>
            {accountEmail && (
              <Button
                title="Alterar senha"
                outlined
                onPress={() => navigation.navigate("RecoveryPassword", { email: accountEmail })}
              />
            )}
            <Button title="Salvar alterações" loading={saving} onPress={save} />
          </View>
        </ScrollView>
        {!keyboardVisible && <NavBar activeUserPage={true} />}
      </KeyboardAvoidingView>
    </Main>
  );
};
