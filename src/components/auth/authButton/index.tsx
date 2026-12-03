import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { theme } from "../../../style/theme";
import { LoadingIndicator } from "../../loadingIndicator";
import { Buttonregister, TextButton } from "./style";

interface PropsButton {
	text: string;
	disabled?: boolean;
	loading?: boolean;
	onPress?: () => void;
}

export const ButtonAuth = ({ text, onPress, disabled = false, loading = false }: PropsButton) => {
	const { isSmall } = useBreakpoint();
	const isDisabled = disabled || loading;

	return (
		<Buttonregister
			disabled={isDisabled}
			onPress={onPress}
			accessibilityRole="button"
			accessibilityLabel={text}
			accessibilityState={{ busy: loading, disabled: isDisabled }}
		>
			{loading ? (
				<LoadingIndicator label={text} placement="inline" color={theme.colors.white} />
			) : (
				<TextButton isSmall={isSmall}>{text}</TextButton>
			)}
		</Buttonregister>
	);
};
