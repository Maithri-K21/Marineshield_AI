function sendSOS() {

    const alertBox = document.getElementById("sosAlert");

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            function (position) {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                console.log("SOS GPS Location:");
                console.log("Latitude:", latitude);
                console.log("Longitude:", longitude);

                alertBox.innerHTML = `
                    🚨 <strong>Emergency SOS Sent!</strong><br>
                    Coast Guard has been notified.<br>
                    📍 GPS Location: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}
                `;

                alertBox.classList.remove("d-none");

                setTimeout(function () {
                    alertBox.classList.add("d-none");
                }, 8000);
            },

            function () {

                alertBox.innerHTML = `
                    🚨 <strong>Emergency SOS Sent!</strong><br>
                    ⚠️ GPS location could not be obtained.
                `;

                alertBox.classList.remove("d-none");

                setTimeout(function () {
                    alertBox.classList.add("d-none");
                }, 5000);
            }
        );

    } else {

        alertBox.innerHTML = `
            🚨 <strong>Emergency SOS Sent!</strong><br>
            ⚠️ GPS is not supported by this browser.
        `;

        alertBox.classList.remove("d-none");

        setTimeout(function () {
            alertBox.classList.add("d-none");
        }, 5000);
    }
}