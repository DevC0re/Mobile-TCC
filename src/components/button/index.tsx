import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react-native";

import { LoadingIndicator } from "../loadingIndicator";
import { ButtonContainer, ButtonText } from "./style";

interface ButtonProps
	extends Omit<
		ComponentProps<typeof ButtonContainer>,
		"$outlined" | "children"
	> {
	title: string;
	outlined?: boolean;
	icon?: LucideIcon;
	loading?: boolean;
}

export const Button = ({
	title,
	outlined = false,
	icon: Icon,
	disabled = false,
	loading = false,
	accessibilityState,
	...rest
}: ButtonProps) => {
	const color = outlined ? "#19344E" : "#FFFFFF";
	const isDisabled = disabled || loading;

	return (
		<ButtonContainer
			$outlined={outlined}
			disabled={isDisabled}
			accessibilityRole="button"
			accessibilityLabel={title}
			accessibilityState={{ ...accessibilityState, busy: loading, disabled: isDisabled }}
			style={{ opacity: disabled && !loading ? 0.5 : 1 }}
			{...rest}
		>
			{loading ? (
				<LoadingIndicator label={title} placement="inline" color={color} />
			) : (
				<>
					{Icon && <Icon size={22} color={color} strokeWidth={2.5} />}
					<ButtonText $outlined={outlined}>{title}</ButtonText>
				</>
			)}
		</ButtonContainer>
	);
};
