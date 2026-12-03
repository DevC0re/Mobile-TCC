import { useMemo, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ChevronRight, Plus, X } from "lucide-react-native";
import { Alert, Modal, Pressable, ScrollView, View } from "react-native";
import { Button } from "../../components/button";
import { LoadingIndicator } from "../../components/loadingIndicator";
import { InsuranceCard, InsuranceNotice } from "../../components/medupFlow/InsuranceWidgets";
import { ScreenLayout } from "../../components/medupFlow/ScreenLayout";
import { BodyText, CaptionText, Heading, SectionSpace, Subheading } from "../../components/medupFlow/style";
import { useMedupDemo } from "../../features/medupDemo/DemoContext";
import type { InsuranceId } from "../../features/medupDemo/data";
import { theme } from "../../style/theme";
import type { NavigationType } from "../../types/navigationType";
import { BottomSheet, HeaderRow, IconPressable, SearchBox, SheetRow } from "./style";

type Nav = NativeStackNavigationProp<NavigationType>;

export const InsurancePlansPage = () => {
  const navigation = useNavigation<Nav>();
  const { insurances, addInsurance, removeInsurance, plans, loadingPreferences, loadingPlans } = useMedupDemo();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [savingInsurance, setSavingInsurance] = useState(false);
  const options = useMemo(() => plans.filter((option) =>
    option.name.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))), [query, plans]);

  const selectInsurance = async (id: InsuranceId) => {
    if (savingInsurance) return;
    setSavingInsurance(true);
    setOpen(false);
    setQuery("");
    try {
      await addInsurance(id);
    } finally {
      setSavingInsurance(false);
    }
  };
  const confirmRemove = (id: InsuranceId) => {
    if (savingInsurance) return;
    Alert.alert("Remover convênio?", `Deseja remover ${(plans.find(p => p.id === id)?.name ?? "Convênio")} dos seus convênios?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: () => removeInsurance(id) },
    ]);
  };
  const loadingSavedInsurance = loadingPreferences || (loadingPlans && insurances.length > 0);

  return (
    <>
      <ScreenLayout title="Meus convênios" navbar>
        <CaptionText>Seu convênio principal é salvo na conta. Selecionar outro substitui o anterior.</CaptionText>
        <InsuranceNotice />
        <SectionSpace>
          {loadingSavedInsurance && <LoadingIndicator label="Carregando convênio cadastrado" />}
          {!loadingSavedInsurance && insurances.map((id) => (
            <InsuranceCard
              key={id}
              name={(plans.find(p => p.id === id)?.name ?? "Convênio")}
              onPress={() => navigation.navigate("InsuranceHospitals", { insuranceId: id })}
              onEdit={() => confirmRemove(id)}
            />
          ))}
          {!loadingSavedInsurance && insurances.length === 0 && <BodyText>Você ainda não cadastrou nenhum convênio.</BodyText>}
        </SectionSpace>
        <Button title="Adicionar convênio" outlined icon={Plus} loading={savingInsurance} onPress={() => setOpen(true)} />
      </ScreenLayout>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: "flex-end" }}>
          <Pressable
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(23, 44, 61, 0.45)" }}
            onPress={() => setOpen(false)}
            accessibilityLabel="Fechar seleção de convênios"
          />
          <BottomSheet>
            <HeaderRow>
              <Heading>Adicionar convênio</Heading>
              <IconPressable onPress={() => setOpen(false)} accessibilityLabel="Fechar">
                <X size={22} color={theme.colors.navy} />
              </IconPressable>
            </HeaderRow>
            <SearchBox
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar convênio"
              placeholderTextColor={theme.colors.dustyGray}
              accessibilityLabel="Buscar convênio"
              autoCapitalize="none"
            />
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              {loadingPlans && <LoadingIndicator label="Carregando convênios" />}
              {!loadingPlans && options.map((option) => (
                <SheetRow key={option.id} onPress={() => selectInsurance(option.id)}>
                  <Subheading>{option.name}</Subheading>
                  <ChevronRight size={20} color={theme.colors.navy} />
                </SheetRow>
              ))}
              {!loadingPlans && options.length === 0 && <BodyText>Nenhum convênio encontrado.</BodyText>}
            </ScrollView>
          </BottomSheet>
        </View>
      </Modal>
    </>
  );
};
