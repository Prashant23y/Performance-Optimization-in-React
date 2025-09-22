import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useMemo } from "react";

const MapComponent = ({ position }) => {
    const customIcon = useMemo(() => {
        return L.icon({
            iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
            iconSize: [40, 40],
        });
    }, []);

    return (
        <MapContainer center={position} zoom={13} style={{ height: "90vh", width: "100%" }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={customIcon}>
                <Popup>You are here!</Popup>
            </Marker>
        </MapContainer>
    );
};

export default MapComponent;
