import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { NavigationType } from "../../types/navigationType";
import { api } from "../../api/api";
import { useAuth } from "../../features/auth/AuthContext";
import { Alert } from "react-native";
import { useState } from "react";
import { View } from "react-native";
import { ButtonAuth } from "../../components/auth/authButton";
import { Headerauth } from "../../components/auth/authheader";
import { Input } from "../../components/auth/authInput";
import { MessageErro } from "../../components/erroMsg";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import {
	ButtonSectionAuth,
	ConteinerAuth,
	ContentWrapper,
	Main,
	Textinstruction,
	TitleAuth,
} from "../../style/global";
import { showActionError } from "../../utils/actionErrorMessage";
import { TextContainer } from "../accountVerificationPage/style";

interface ErrorMessage {
	password: string;
	confirmPassword: string;
}

export const NewPasswordScreen = () => {
	const { isSmall, isTablet } = useBreakpoint();
	const { user, signOut } = useAuth();

	const [password, setPassword] = useState("");

	const [confirmPassword, setConfirmPassword] = useState("");

	const [error, setError] = useState({
		password: false,
		confirmPassword: false,
	});

	const [errorMessage, setErrorMessage] = useState<ErrorMessage>({
		password: "",
		confirmPassword: "",
	});

  const {params}=useRoute<RouteProp<NavigationType,"NewPassword">>();
  const navigation=useNavigation<NativeStackNavigationProp<NavigationType>>();
  const [code,setCode]=useState("");
  const [busy,setBusy]=useState(false);
  const [resetToken,setResetToken]=useState<string|null>(null);
  const handleResetPassword=async()=>{
    if(busy)return;
    if(!/^\d{6}$/.test(code)||password.length<8||password.length>16||password!==confirmPassword){Alert.alert("Confira os dados","Informe o código de 6 dígitos e senhas iguais de 8 a 16 caracteres.");return;}
    setBusy(true);
    try {
      let token = resetToken;
      if (!token) {
        const { data } = await api.post<{ resetToken: string }>("/api/auth/validar-codigo", {
          email: params.email,
          codigo: code,
        });
        token = data.resetToken;
        setResetToken(token);
      }
      await api.post("/api/auth/redefinir-senha", { resetToken: token, novaSenha: password });
      if (user?.email.toLowerCase() === params.email.toLowerCase()) await signOut();
      Alert.alert("Senha redefinida", "Entre com a nova senha.");
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    } catch {
      showActionError("concluir a redefinição da senha");
    } finally {
      setBusy(false);
    }
  };

	return (
		<Main>
			<ConteinerAuth>
				<ContentWrapper>
					<Headerauth />
					<View>
						<TextContainer>
							<TitleAuth>Criar nova senha</TitleAuth>
							<Textinstruction isSmall={isSmall}>
								Por favor, insira e confirme sua nova senha. Você precisará
								fazer login após redefinir sua senha.
							</Textinstruction>
						</TextContainer>
						<View>
                            <Input textplace="Código de 6 dígitos" label="Código recebido por e-mail" keyboardType="number-pad" value={code} onChangeText={v=>{setCode(v);setResetToken(null);}} />
							<Input
								textplace={"******"}
								label={"Senha:"}
								password
								autocapitalize={"none"}
								onChangeText={setPassword}
								error={error.password}
							/>
							{error.password && (
								<MessageErro errorText={errorMessage.password} />
							)}
							<Input
								textplace={"******"}
								label={"Confirme sua senha"}
								password
								autocapitalize={"none"}
								onChangeText={setConfirmPassword}
								error={error.confirmPassword}
							/>
							{error.confirmPassword && (
								<MessageErro errorText={errorMessage.confirmPassword} />
							)}
						</View>
					</View>
				</ContentWrapper>

				<ButtonSectionAuth>
					<ButtonAuth
						text={"Redefinir senha"}
						loading={busy}
						onPress={handleResetPassword}
					/>
				</ButtonSectionAuth>
			</ConteinerAuth>
		</Main>
	);
};
