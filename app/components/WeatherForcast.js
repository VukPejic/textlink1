import { useState, useEffect } from "react";
import axios from "axios";

const WeatherForecast = ({ user }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                navigator.geolocation.getCurrentPosition(async (position) => {
                    const { latitude, longitude } = position.coords;

                    const response = await axios.get(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}`
                    );

                    setWeather(response.data);
                    setLoading(false);
                }, (error) => {
                    console.error("Error getting location: ", error);
                    setLoading(false);
                });
            } catch (error) {
                console.error("Error fetching weather: ", error);
                setLoading(false);
            }
        };

        fetchWeather();
    }, []);

    const handleSendSMS = async () => {
        if (!user?.phone) {
            alert("No phone number available.");
            return;
        }

        const message = `
Weather Info:
City: ${weather.name} 
Temperature: ${weather.main.temp}°C
Condition: ${weather.weather[0].description}
Humidity: ${weather.main.humidity}%
Wind Speed: ${weather.wind.speed} m/s
Pressure: ${weather.main.pressure} hPa
        `;

        try {
            const response = await axios.post("/api/send-sms", {
                phone: user.phone,
                message: message,
            });

            if (response.status === 200) {
                alert("Weather info sent successfully!");
            } else {
                alert("Failed to send weather info.");
            }
        } catch (error) {
            console.error("Error sending SMS:", error);
            alert("An error occurred while sending the SMS.");
        }
    };

    return (
        <div className="p-6 bg-white rounded shadow-md w-full max-w-lg mx-auto mt-6">
            {loading ? (
                <p className="text-gray-600">Loading weather...</p>
            ) : weather ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <h2 className="text-2xl p-4 font-semibold">Weather in {weather.name}</h2>
                    <p className="pb-2 text-lg">Temperature: {weather.main.temp}°C</p>
                    <p className="text-lg">Condition: {weather.weather[0].description}</p>
                    <button onClick={handleSendSMS} className="mt-5 px-4 py-2 bg-black text-white rounded hover:bg-gray-700">
                        Send Some More Information
                    </button>
                </div>
            ) : (
                <p className="text-red-500">Failed to load weather.</p>
            )}
        </div>
    );
};

export default WeatherForecast;
