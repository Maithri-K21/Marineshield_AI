// ===============================
// MARINESHIELD LIVE MARITIME MAP
// ===============================

// Default location: Karwar
const defaultLat = 14.8136;
const defaultLon = 74.1297;

// Initialize map
var map = L.map("map").setView(
    [defaultLat, defaultLon],
    11
);


// OpenStreetMap
L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(map);


// ===============================
// DEFAULT HARBOR MARKER
// ===============================

L.marker([defaultLat, defaultLon])
    .addTo(map)
    .bindPopup("⚓ Karwar Harbor");


// ===============================
// GET USER GPS
// ===============================

if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;


            // Update GPS card
            const gpsElement =
                document.getElementById("gps-location");

            if (gpsElement) {

                gpsElement.innerHTML =
                    lat.toFixed(4) +
                    "<br>" +
                    lon.toFixed(4);

            }


            // Move map
            map.setView(
                [lat, lon],
                12
            );


            // ===============================
            // USER LOCATION
            // ===============================

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup("📍 You are here")
                .openPopup();


            // ===============================
            // AI SAFE ROUTE
            // ===============================

            const safeRoute = [

                [lat, lon],

                [lat + 0.010,
                 lon + 0.010],

                [lat + 0.020,
                 lon + 0.015]

            ];


            L.polyline(
                safeRoute,
                {
                    color: "green",
                    weight: 5
                }
            )
            .addTo(map)
            .bindPopup(
                "✅ AI Suggested Safe Route"
            );


            // ===============================
            // DANGER ZONE
            // ===============================

            L.circle(
                [
                    lat + 0.03,
                    lon + 0.02
                ],
                {
                    color: "red",
                    fillColor: "#f03",
                    fillOpacity: 0.35,
                    radius: 3000
                }
            )
            .addTo(map)
            .bindPopup(
                "🚨 High Wave Risk Zone"
            );


            // ===============================
            // BOAT A
            // ===============================

            L.marker(
                [
                    lat + 0.015,
                    lon + 0.010
                ]
            )
            .addTo(map)
            .bindPopup(
                "🚤 Fishing Boat A"
            );


            // ===============================
            // BOAT B
            // ===============================

            L.marker(
                [
                    lat - 0.012,
                    lon - 0.015
                ]
            )
            .addTo(map)
            .bindPopup(
                "🚤 Fishing Boat B"
            );


            // ===============================
            // COAST GUARD
            // ===============================

            L.marker(
                [
                    lat + 0.025,
                    lon - 0.020
                ]
            )
            .addTo(map)
            .bindPopup(
                "🛟 Coast Guard Station"
            );

        },


        // ===============================
        // GPS ERROR
        // ===============================

        function (error) {

            console.log(
                "GPS unavailable:",
                error.message
            );

            const gpsElement =
                document.getElementById("gps-location");

            if (gpsElement) {

                gpsElement.innerHTML =
                    "Offline";

            }

        }

    );

} else {

    console.log(
        "Geolocation is not supported."
    );

}