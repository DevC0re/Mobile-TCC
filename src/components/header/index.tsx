import { useNavigation, useNavigationState } from "@react-navigation/native";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import LogoHeader from "./logoHeader";
import { Headerconteiner, Title } from "./style";

interface PropsHeader {
	title: string;
}

export const Header = ({ title }: PropsHeader) => {
	const { isSmall } = useBreakpoint();
	const navigation = useNavigation();
	const canGoBack = useNavigationState((state) => state.index > 0);

	return (
		<Headerconteiner>
			{canGoBack ? (
				<Pressable
					accessibilityRole="button"
					accessibilityLabel="Voltar"
					onPress={navigation.goBack}
				>
					<ArrowLeft />
				</Pressable>
			) : (
				<View style={{ width: 24 }} />
			)}
			<Title isSmall={isSmall}>{title}</Title>
			<LogoHeader />
		</Headerconteiner>
	);
};
