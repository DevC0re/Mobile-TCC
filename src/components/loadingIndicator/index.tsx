import { ActivityIndicator, StyleSheet } from "react-native";
import { theme } from "../../style/theme";

interface LoadingIndicatorProps {
	label: string;
	placement?: "inline" | "section" | "screen";
	color?: string;
}

export const LoadingIndicator = ({
	label,
	placement = "section",
	color = theme.colors.teal,
}: LoadingIndicatorProps) => (
	<ActivityIndicator
		accessible
		accessibilityRole="progressbar"
		accessibilityLabel={label}
		accessibilityLiveRegion="polite"
		accessibilityState={{ busy: true }}
		color={color}
		size={placement === "screen" ? "large" : "small"}
		style={styles[placement]}
	/>
);

const styles = StyleSheet.create({
	inline: {},
	section: { minHeight: 64, justifyContent: "center" },
	screen: { flex: 1, minHeight: 64, justifyContent: "center" },
});
