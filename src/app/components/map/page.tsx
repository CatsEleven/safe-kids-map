"use client";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export default function Map() {
    const position: [number, number] = [35.6812, 139.7671];

    return (
        <MapContainer
            center={position}
            zoom={13}
            className="h-[100%] w-[100%]"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
                <Popup>東京駅</Popup>
            </Marker>
        </MapContainer>
    );
}
