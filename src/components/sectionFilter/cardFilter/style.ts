import { Text, View, Pressable } from "react-native";
import styled from "styled-components/native";
import { theme } from "../../../style/theme";

type FilterStyleProps = { $selected: boolean };

export const CardFilterContainer = styled(View)<FilterStyleProps>`
    background-color: ${({ $selected }) => $selected ? theme.colors.navy : theme.colors.white};
    border: 1px solid ${({ $selected }) => $selected ? theme.colors.navy : theme.colors.black};
    border-radius: 100px;
    align-items: center;
    padding: 10px 20px ;
    
`;
export const CardFilterText = styled(Text)`
     font-family: ${theme.fonts.medium};
    font-size: 20px;
    color: ${theme.colors.black};
    text-align: center;
`;

export const CardStyle = styled(Pressable)`
    gap: 5px;
    align-items: center;
    padding: 5px 10px ;
    flex-direction: column;
    
`;
