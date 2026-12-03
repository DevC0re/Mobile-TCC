import { useState } from "react";
import { Platform } from "react-native";
import { GoogleSignin, isSuccessResponse } from "@react-native-google-signin/google-signin";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { NavigationType } from "../../../types/navigationType";
import { useAuth } from "../../../features/auth/AuthContext";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { showActionError } from "../../../utils/actionErrorMessage";
import { LoadingIndicator } from "../../loadingIndicator";
import { GoogleLogo } from "../../logoGoogle";
import { ButtonStyle, TextButton } from "./style";
export const SsoButton = () => {
 const { isSmall } = useBreakpoint();
 const { signInGoogle } = useAuth();
 const navigation = useNavigation<NativeStackNavigationProp<NavigationType>>();
 const [busy, setBusy] = useState(false);

 const signIn = async () => {
   if (busy) return;
   const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
   if (!webClientId || Platform.OS === "web") {
     showActionError("entrar com o Google");
     return;
   }
   setBusy(true);
   try {
     GoogleSignin.configure({ webClientId });
     if (Platform.OS === "android") await GoogleSignin.hasPlayServices();
     const result = await GoogleSignin.signIn();
     if (!isSuccessResponse(result)) return;
     if (!result.data.idToken) {
       showActionError("entrar com o Google");
       return;
     }
     await signInGoogle(result.data.idToken);
     navigation.reset({ index: 0, routes: [{ name: "HomePage" }] });
   } catch {
     showActionError("entrar com o Google");
   } finally {
     setBusy(false);
   }
 };
 return (
   <ButtonStyle
     onPress={signIn}
     disabled={busy}
     accessibilityRole="button"
     accessibilityLabel="Faça login com o Google"
     accessibilityState={{ busy, disabled: busy }}
   >
     {busy ? (
       <LoadingIndicator label="Entrando com o Google" placement="inline" />
     ) : (
       <>
         <GoogleLogo />
         <TextButton isSmall={isSmall}>Faça login com o Google</TextButton>
       </>
     )}
   </ButtonStyle>
 );
};
