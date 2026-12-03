import { api } from "../../api/api";
import { type RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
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
	TitleAuth,
} from "../../style/global";
import type { NavigationType } from "../../types/navigationType";
import { showActionError } from "../../utils/actionErrorMessage";
import { validations } from "../../utils/validations";
import { TextConteiner, Textinstruction } from "./style";

type NavigationProps = NativeStackNavigationProp<
	NavigationType,
	"RecoveryPassword"
>;

export const PasswordRecovery = () => {
	const { isSmall } = useBreakpoint();

	const navigation = useNavigation<NavigationProps>();

	const accountEmail = useRoute<RouteProp<NavigationType, "RecoveryPassword">>().params?.email;
	const [enteredEmail, setEnteredEmail] = useState("");
	const email = accountEmail ?? enteredEmail;
	const [emailError, setEmailError] = useState("");
	const [error, setError] = useState(false);

	const [busy, setBusy] = useState(false);
	const handleRecoverAccount = async () => {
		if (busy) return;
		if (!email.trim()) {
			setError(true);
			setEmailError("Preencha os campos");
		} else if (!validations(email.trim())) {
			setError(true);
			setEmailError("Digite um e-mail válido");
		} else {
			setError(false);
			setEmailError("");

			setBusy(true);
			try {
				await api.post("/api/auth/esqueci-senha", { email: email.trim() });
				navigation.navigate("NewPassword", { email: email.trim() });
			} catch {
				showActionError("enviar o código de redefinição de senha");
			} finally {
				setBusy(false);
			}
		}
	};

	return (
		<Main>
			<ConteinerAuth>
				<ContentWrapper>
					<Headerauth />
					<View>
						<TextConteiner>
							<TitleAuth>{accountEmail ? "Alterar senha" : "Esqueceu sua senha"}</TitleAuth>
							<Textinstruction isSmall={isSmall}>
								{accountEmail
									? "Enviaremos um código para o e-mail da sua conta."
									: "Sem problemas! Insira seu endereço de e-mail abaixo e enviaremos um código para redefinir sua senha."}
							</Textinstruction>
						</TextConteiner>
						<Input
							textplace={"Digite seu E-mail"}
							label={"Email:"}
							value={email}
							onChangeText={setEnteredEmail}
							editable={!accountEmail}
							error={error}
						/>
						{error && <MessageErro errorText={emailError} />}
					</View>
				</ContentWrapper>

				<ButtonSectionAuth>
					<ButtonAuth
						text={"Enviar instrução de redefinição"}
						loading={busy}
						onPress={handleRecoverAccount}
					/>
				</ButtonSectionAuth>
			</ConteinerAuth>
		</Main>
	);
};
