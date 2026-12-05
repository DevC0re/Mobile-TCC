import styled from "styled-components/native";
import { Pressable } from "react-native";
import { theme } from "../../style/theme";

export const Container = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 8px;
`;

export const PhotoActions = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
`;

export const ProfileImage = styled.Image`
  width: 85px;
  height: 85px;
  border-radius: 73px;
  border-width: 2px;
  border-color: #ffffff;
`;

export const ChangePhotoButton = styled(Pressable)`
  flex-direction: row;
  flex-shrink: 1;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 48px;
  min-height: 48px;
  padding: 10px 14px;
  border-radius: 8px;
  background-color: ${theme.colors.white};
`;

export const ChangePhotoText = styled.Text`
    flex-shrink: 1;
    font-size: 16px; 
    font-family: ${theme.fonts.semibold};
    color: ${theme.colors.black};
`;

export const DeletePhotoButton = styled(Pressable)`
  flex-shrink: 1;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 48px;
  gap: 4px;
  padding: 6px 8px;
`;

export const DeletePhotoText = styled.Text`
  color: ${theme.colors.redSurface};
  font-family: ${theme.fonts.semibold};
  font-size: 12px;
  text-align: center;
`;

export const ProfileImageContainer = styled.View`
  width: 85px;
  height: 85px;
  border-radius: 73px;
  background-color: ${theme.colors.beige};
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;
