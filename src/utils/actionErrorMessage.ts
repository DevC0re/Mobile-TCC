import { Alert } from "react-native";

const retryLater = "Tente novamente mais tarde.";

export function actionErrorMessage(action: string): string {
	return `Não foi possível ${action}. ${retryLater}`;
}

export function showActionError(action: string): void {
	Alert.alert(`Não foi possível ${action}`, retryLater);
}
