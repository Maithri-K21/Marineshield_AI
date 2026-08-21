from flask import Flask, render_template
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)


# ================= AI RISK =================

def calculate_risk(weather, wind_speed):

    risk = 20

    if weather in ["Rain", "Thunderstorm", "Drizzle"]:
        risk += 40

    if weather == "Clouds":
        risk += 15

    if wind_speed >= 10:
        risk += 30
    elif wind_speed >= 6:
        risk += 15

    if risk >= 80:
        status = "High Risk"
    elif risk >= 50:
        status = "Medium Risk"
    else:
        status = "Low Risk"

    return risk, status


# ================= SEA STATUS =================

def calculate_sea_status(wind_speed):

    if wind_speed >= 10:
        return "Rough", "3.5 m"

    elif wind_speed >= 6:
        return "Moderate", "2.3 m"

    else:
        return "Calm", "1.0 m"


# ================= SAFE ROUTE =================

def recommend_route(risk):

    if risk >= 80:
        return "⚠ Route B Recommended"

    elif risk >= 50:
        return "⚠ Sail With Caution"

    else:
        return "✅ Route A Safe"


# ================= DASHBOARD =================

@app.route("/")
def home():

    API_KEY = os.getenv("OPENWEATHER_API_KEY")
    CITY = "Karwar"

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?q={CITY}&appid={API_KEY}&units=metric"
    )

    try:

        response = requests.get(url, timeout=10)

        weather_data = response.json()

        if response.status_code == 200:

            weather = weather_data["weather"][0]["main"]
            wind_speed = weather_data["wind"]["speed"]

            # AI calculations
            risk, risk_status = calculate_risk(
                weather,
                wind_speed
            )

            sea_status, wave_height = calculate_sea_status(
                wind_speed
            )

            route = recommend_route(risk)

            dashboard_data = {

                "temperature":
                    f"{weather_data['main']['temp']}°C",

                "weather":
                    weather,

                "humidity":
                    f"{weather_data['main']['humidity']}%",

                "wind_speed":
                    f"{wind_speed} m/s",

                "sea_status":
                    sea_status,

                "wave_height":
                    wave_height,

                "risk":
                    risk,

                "risk_status":
                    risk_status,

                "gps":
                    "Online",

                "route":
                    route,

                "tracking":
                    "Tracking Active",

                "harbor":
                    "Karwar Harbor"
            }

        else:

            dashboard_data = {

                "temperature": "N/A",
                "weather": "Unavailable",
                "humidity": "N/A",
                "wind_speed": "N/A",
                "sea_status": "Unknown",
                "wave_height": "--",
                "risk": 0,
                "risk_status": "Unknown",
                "gps": "Offline",
                "route": "Unavailable",
                "tracking": "No Data",
                "harbor": "Karwar Harbor"
            }

    except Exception as e:

        print("API ERROR:", e)

        dashboard_data = {

            "temperature": "N/A",
            "weather": "Unavailable",
            "humidity": "N/A",
            "wind_speed": "N/A",
            "sea_status": "Unknown",
            "wave_height": "--",
            "risk": 0,
            "risk_status": "Unknown",
            "gps": "Offline",
            "route": "Unavailable",
            "tracking": "No Data",
            "harbor": "Karwar Harbor"
        }

    return render_template(
        "dashboard.html",
        data=dashboard_data
    )


# ================= RUN =================

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )