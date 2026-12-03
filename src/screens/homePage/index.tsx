import { Text, View } from "react-native";
import { Header } from "../../components/header";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { NavBar } from "../../components/navBar";
import { SectionCardHospital } from "../../components/sectionCardHospital";
import { SectionScrollhorizontal } from "../../components/sectionCardHospitalSideCarousel";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { Conteiner, Main, ScrollContent, Subtitle } from "./style";
import { useHospitals } from "../../features/hospitals/HospitalsContext";

export const HomePage = () => {
	const { isSmall } = useBreakpoint();
	const { hospitals, loading, error, refresh } = useHospitals();
	const isInitialLoad = loading && hospitals.length === 0;

	return (
		<Main>
			<Conteiner>
				<Header title={"Home"} />
				<ScrollContent showsVerticalScrollIndicator={false}>
					{loading && (
						<LoadingIndicator
							label="Carregando hospitais"
							placement={isInitialLoad ? "screen" : "section"}
						/>
					)}
					{!!error && (
						<Text>
							{error}{" "}
							<Text
								accessibilityRole="button"
								onPress={() => void refresh()}
								style={{ textDecorationLine: "underline" }}
							>
								Atualizar lista
							</Text>
						</Text>
					)}
					{!loading && !error && hospitals.length === 0 && <Text>Nenhum hospital cadastrado.</Text>}
					{hospitals.length > 0 && (
						<>
							<SectionScrollhorizontal />
							<View>
								<Subtitle isSmall={isSmall}>Próximos de Você</Subtitle>
							</View>
							<SectionCardHospital />
						</>
					)}
				</ScrollContent>
				<NavBar activeHomePage={true} />
			</Conteiner>
		</Main>
	);
};
