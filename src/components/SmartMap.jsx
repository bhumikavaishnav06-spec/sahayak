import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";

// Fix marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom icons
const volunteerIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32],
});

const requestIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32],
});

const userIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32],
});

// Distance formula
function getDistance([lat1, lon1], [lat2, lon2]) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(a));
}

export default function SmartMap() {
  const [userPos, setUserPos] = useState(null);
  const [route, setRoute] = useState([]);
  const [movingPos, setMovingPos] = useState([28.63, 77.22]);

  // Sample data (replace with real later)
  const requests = [
    { name: "Food Needed", position: [28.61, 77.20] },
  ];

  const volunteers = [
    { name: "Rahul", position: [28.63, 77.22] },
    { name: "Aisha", position: [28.60, 77.18] },
  ];

  // Get GPS
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
      },
      () => setUserPos([28.6139, 77.209])
    );
  }, []);

  // Find nearest volunteer
  const nearest = useMemo(() => {
    if (!requests.length) return null;

    let best = volunteers[0];
    let minDist = getDistance(requests[0].position, best.position);

    volunteers.forEach((v) => {
      const d = getDistance(requests[0].position, v.position);
      if (d < minDist) {
        best = v;
        minDist = d;
      }
    });

    return { ...best, distance: minDist.toFixed(2) };
  }, [requests, volunteers]);

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setMovingPos((prev) => [
        prev[0] - 0.0003,
        prev[1] - 0.0003,
      ]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Fetch route (OSRM)
  useEffect(() => {
    async function getRoute() {
      if (!nearest) return;

      const [vLat, vLng] = nearest.position;
      const [rLat, rLng] = requests[0].position;

      const url = `https://router.project-osrm.org/route/v1/driving/${vLng},${vLat};${rLng},${rLat}?overview=full&geometries=geojson`;

      try {
        const res = await fetch(url);
        const data = await res.json();

        const coords = data.routes[0].geometry.coordinates.map(
          ([lng, lat]) => [lat, lng]
        );

        setRoute(coords);
      } catch (e) {
        console.log("Route error", e);
      }
    }

    getRoute();
  }, [nearest]);

  const center = userPos || [28.6139, 77.209];

  return (
    <div className="card">
      <h3>🌍 Smart Live Map</h3>

      <MapContainer
        center={center}
        zoom={12}
        style={{ height: "420px", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User */}
        {userPos && (
          <Marker position={userPos} icon={userIcon}>
            <Popup>📍 You</Popup>
          </Marker>
        )}

        {/* Request */}
        <Marker position={requests[0].position} icon={requestIcon}>
          <Popup>🔴 Request Location</Popup>
        </Marker>

        {/* Volunteer */}
        {nearest && (
          <Marker position={nearest.position} icon={volunteerIcon}>
            <Popup>
              🟢 {nearest.name} <br />
              Distance: {nearest.distance} km
            </Popup>
          </Marker>
        )}

        {/* Moving volunteer */}
        <Marker position={movingPos}>
          <Popup>🚴 Moving Volunteer</Popup>
        </Marker>

        {/* Route */}
        {route.length > 0 && <Polyline positions={route} />}
      </MapContainer>

      {/* AI Suggestion */}
      <p style={{ marginTop: "10px" }}>
        🧠 Assign <b>{nearest?.name}</b> ({nearest?.distance} km away)
      </p>
    </div>
  );
}