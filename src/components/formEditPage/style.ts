import styled from "styled-components/native";
import { theme } from "../../style/theme";

export const Container = styled.View`
    flex-grow: 1;
    justify-content: center;
    align-self: center;
    width: 100%;
    max-width: 440px;
    gap: 12px;
`;

export const Title = styled.Text`
    color: ${theme.colors.navy};
    font-family: ${theme.fonts.semibold};
    font-size: 18px;
    text-align: center;
`;
export const SubTitle = styled.Text`
    color: ${theme.colors.navy};
    font-family: ${theme.fonts.regular};
    font-size: 13px;
`;
