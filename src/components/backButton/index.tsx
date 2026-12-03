import { useNavigation, useNavigationState } from "@react-navigation/native";
import { Undo2 } from "lucide-react-native";
import { Back } from "./style";

export const BackButton = () => {
	const navigation = useNavigation();
	const canGoBack = useNavigationState((state) => state.index > 0);

	if (!canGoBack) return null;

	return (
		<Back accessibilityRole="button" accessibilityLabel="Voltar" onPress={navigation.goBack}>
			<Undo2 />
		</Back>
	);
};
