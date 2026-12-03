
import {
    Camera,
    Map,
    Marker,
} from "@maplibre/maplibre-react-native";

import { Crosshair, MapPin } from "lucide-react-native";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "../../style/theme";
import type { Coordinates } from "../../types/addressType";
import { actionErrorMessage } from "../../utils/actionErrorMessage";
import { LoadingIndicator } from "../loadingIndicator";

import {
    Attribution,
    LocationButton,
    LocationButtonText,
    LocationButtonWrapper,
    MapCard,
    MapLayer,
    MarkerBubble,
} from "./style";

const DEFAULT_LOCATION: Coordinates = {
    latitude: -23.5505,
    longitude: -46.6333,
};

interface AddressMapPreviewProps {
    coordinates: Coordinates | null;
    onUseLocation: () => void;
    loading?: boolean;
}

export const AddressMapPreview = ({
                                      coordinates,
                                      onUseLocation,
                                      loading = false,
                                  }: AddressMapPreviewProps) => {
    const center = coordinates ?? DEFAULT_LOCATION;
    const [mapState, setMapState] = useState<"loading" | "ready" | "error">("loading");

    return (
        <View>
            <MapCard>
                <MapLayer pointerEvents="none">
                    <Map
                        androidView="texture"
                        mapStyle="https://tiles.openfreemap.org/styles/liberty"
                        dragPan={false}
                        touchZoom={false}
                        touchRotate={false}
                        touchPitch={false}
                        doubleTapZoom={false}
                        onDidFinishLoadingMap={() => setMapState("ready")}
                        onDidFailLoadingMap={() => setMapState("error")}
                        attribution
                    >
                        <Camera
                            key={`${center.latitude}:${center.longitude}`}
                            initialViewState={{
                                center: [
                                    center.longitude,
                                    center.latitude,
                                ],
                                zoom: coordinates ? 15 : 12,
                            }}
                        />

                        {coordinates && (
                            <Marker
                                id="endereco"
                                lngLat={[
                                    coordinates.longitude,
                                    coordinates.latitude,
                                ]}
                            >
                                <MarkerBubble>
                                    <MapPin
                                        size={19}
                                        color={theme.colors.teal}
                                    />
                                </MarkerBubble>
                            </Marker>
                        )}
                    </Map>
                </MapLayer>

                {mapState === "loading" && (
                    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                        <LoadingIndicator label="Carregando mapa" placement="screen" />
                    </View>
                )}

                <LocationButtonWrapper>
                    <LocationButton
                        onPress={onUseLocation}
                        disabled={loading}
                        accessibilityRole="button"
                        accessibilityLabel="Usar minha localização"
                        accessibilityState={{ busy: loading, disabled: loading }}
                    >
                        {loading ? (
                            <LoadingIndicator
                                label="Buscando sua localização"
                                placement="inline"
                                color={theme.colors.navy}
                            />
                        ) : (
                            <Crosshair
                                size={15}
                                color={theme.colors.navy}
                            />
                        )}

                        <LocationButtonText>
                            {loading
                                ? "Localizando..."
                                : "Usar minha localização"}
                        </LocationButtonText>
                    </LocationButton>
                </LocationButtonWrapper>
            </MapCard>

            <Attribution>
                © OpenStreetMap contributors · OpenFreeMap
            </Attribution>
            {mapState === "error" && (
                <Text
                    accessibilityLiveRegion="polite"
                    style={{ color: theme.colors.redSurface, fontSize: 12, marginTop: 4 }}
                >
                    {actionErrorMessage("carregar o mapa")}
                </Text>
            )}
        </View>
    );
};
